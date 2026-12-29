"use client"

import * as React from "react"
import { Slider } from "@base-ui/react/slider"
import { cn } from "@/lib/utils"

type WaveformMarker = {
  /** Second in the track. */
  at: number
  /** Read by screen readers, for example "Mei at 0:42". */
  label: string
  /** What stands at that moment: a face, a dot, an icon. */
  children: React.ReactNode
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`

/** Fits any number of peaks into the bars there are, keeping the loudest of each group. */
function resample(peaks: number[], bars: number) {
  return Array.from({ length: bars }, (_, at) => {
    const from = Math.floor((at / bars) * peaks.length)
    const to = Math.max(from + 1, Math.floor(((at + 1) / bars) * peaks.length))
    return Math.max(0.04, ...peaks.slice(from, to))
  })
}

/** The shape of a sound, and the slider to move through it. It draws and scrubs; playing is up to you. */
function Waveform({
  peaks,
  duration,
  value,
  defaultValue = 0,
  onValueChange,
  bars = 88,
  height = 64,
  markers = [],
  "aria-label": label = "Position",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  /** Loudness over time, each from 0 to 1. Any number of them. */
  peaks: number[]
  /** Length in seconds. */
  duration: number
  /** Second that plays now. Use it with onValueChange. */
  value?: number
  /** Second to start at. */
  defaultValue?: number
  /** Called with the new second while people drag, click or use the keys. */
  onValueChange?: (seconds: number) => void
  /** How many bars to draw. Use fewer in narrow places. */
  bars?: number
  /** Height of the wave in px. */
  height?: number
  /** Things that sit at a moment of the track. A click jumps there. */
  markers?: WaveformMarker[]
}) {
  const [own, setOwn] = React.useState(defaultValue)
  const layers = React.useRef<HTMLDivElement>(null)
  const time = Math.min(duration, value ?? own)
  const shape = React.useMemo(() => resample(peaks, bars), [peaks, bars])
  const seek = (next: number) => {
    setOwn(next)
    onValueChange?.(next)
  }

  /** Bars near the pointer rise. It writes to the bars directly, so moving the pointer renders nothing. */
  const lift = (x: number | null) => {
    layers.current?.querySelectorAll<HTMLElement>("[data-bars]").forEach((row) => {
      ;[...row.children].forEach((bar, at) => {
        const away = x === null ? 9 : Math.abs((at + 0.5) / bars - x) * bars
        ;(bar as HTMLElement).style.scale = away < 5 ? `1 ${1 + 0.55 * (1 - away / 5)}` : ""
      })
    })
  }

  const row = (played: boolean) => (
    <div
      data-bars=""
      aria-hidden
      className={cn("absolute inset-0 flex items-center gap-px sm:gap-0.5", played ? "text-foreground" : "text-foreground/25")}
      style={played ? { clipPath: `inset(-20% ${100 - (time / duration) * 100}% -20% 0)` } : undefined}
    >
      {shape.map((peak, at) => (
        <span key={at} className="min-w-px flex-1 rounded-xs bg-current transition-[scale] duration-150 ease-out motion-reduce:scale-none! motion-reduce:transition-none" style={{ height: `${peak * 72}%` }} />
      ))}
    </div>
  )

  return (
    <div data-slot="waveform" className={cn("w-full min-w-0", className)} {...props}>
      {markers.length ? (
        <div data-slot="waveform-markers" className="relative h-8">
          {markers.map((marker) => (
            <button
              key={`${marker.at}-${marker.label}`}
              type="button"
              aria-label={marker.label}
              onClick={() => seek(marker.at)}
              data-passed={time >= marker.at ? "" : undefined}
              className="absolute bottom-0 flex size-8 -translate-x-1/2 items-center justify-center outline-none transition-[translate,opacity] duration-200 after:absolute after:top-full after:h-2 after:w-px after:bg-foreground/30 hover:z-10 hover:-translate-y-0.5 focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ring/60 motion-reduce:transition-none not-data-passed:opacity-60"
              style={{ left: `clamp(1rem, ${(marker.at / duration) * 100}%, 100% - 1rem)` }}
            >
              {marker.children}
            </button>
          ))}
        </div>
      ) : null}
      <Slider.Root min={0} max={duration} step={0.1} largeStep={5} value={time} onValueChange={(next) => seek(next)}>
        <Slider.Control
          className="group/wave relative block cursor-pointer touch-pan-y select-none"
          style={{ height }}
          onPointerMove={(event) => {
            if (event.pointerType === "touch") return
            const box = event.currentTarget.getBoundingClientRect()
            const x = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width))
            const hint = event.currentTarget.querySelector<HTMLElement>("[data-hint]")
            if (hint) {
              hint.style.left = `${x * 100}%`
              hint.dataset.hint = clock(x * duration)
            }
            lift(x)
          }}
          onPointerLeave={() => lift(null)}
        >
          <Slider.Track className="h-full w-full" ref={layers}>
            {row(false)}
            {row(true)}
            <Slider.Thumb
              aria-label={label}
              getAriaValueText={(_, at) => `${clock(at)} of ${clock(duration)}`}
              className="h-full w-0.5 rounded-xs bg-brand has-focus-visible:ring-3 has-focus-visible:ring-ring/60"
            />
          </Slider.Track>
          <span
            aria-hidden
            data-hint=""
            className="pointer-events-none absolute -bottom-1 z-10 -translate-x-1/2 translate-y-full rounded-sm bg-foreground px-1.5 text-xs leading-5 font-medium text-background tabular-nums opacity-0 transition-opacity group-hover/wave:opacity-100 before:content-[attr(data-hint)] pointer-coarse:hidden"
          />
        </Slider.Control>
      </Slider.Root>
    </div>
  )
}

export { Waveform, type WaveformMarker }
