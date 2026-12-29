"use client"

import * as React from "react"
import { CheckIcon, TriangleAlertIcon } from "lucide-react"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"
import { CropFrame } from "./crop-frame"
import { centre, crop, formats, keeps, list, middle, photos, type Format, type Point } from "./data"

const clamp = (value: number) => Math.min(1, Math.max(0, value))

export function DemoOneCrop() {
  const [photo, setPhoto] = React.useState(photos[0])
  const [point, setPoint] = React.useState<Point>(() => centre(photos[0]))
  const [mode, setMode] = React.useState("point")
  const [active, setActive] = React.useState<Format>(formats.story)
  const used = mode === "point" ? point : middle
  const cut = crop(active.ratio, used)
  const kept = list.filter((format) => keeps(format.ratio, used, photo)).length

  const follow = (event: React.PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    setMode("point")
    setPoint({ x: clamp((event.clientX - box.left) / box.width), y: clamp((event.clientY - box.top) / box.height) })
  }
  const nudge = (event: React.KeyboardEvent) => {
    const step = event.shiftKey ? 0.1 : 0.02
    const [x, y] = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key] ?? [0, 0]
    if (!x && !y) return
    event.preventDefault()
    setMode("point")
    setPoint({ x: clamp(used.x + x), y: clamp(used.y + y) })
  }
  const frame = (format: Format, className?: string) => <CropFrame format={format} photo={photo} point={used} active={active.id === format.id} onActive={() => setActive(format)} className={className} />

  return (
    <section className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-x-10 gap-y-10 px-4 sm:px-6 lg:grid-cols-[5fr_7fr] lg:px-8">
        <div className="flex flex-col">
          <h2 className="font-heading text-4xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-6xl">Crop it once. Use it five times.</h2>
          <p className="mt-5 max-w-md text-pretty text-muted-foreground">Drag the point to what matters. Every size keeps it in the picture.</p>

          <div className="mt-8 lg:mt-auto lg:pt-8">
            <div
              role="group"
              tabIndex={0}
              aria-label={`Point to keep: ${Math.round(used.x * 100)}% from the left, ${Math.round(used.y * 100)}% from the top. Move it with the arrow keys.`}
              onKeyDown={nudge}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId)
                follow(event)
              }}
              onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && follow(event)}
              className="relative aspect-4/3 cursor-crosshair touch-none overflow-hidden outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={samplePhoto(photo.name)} alt={photo.alt} draggable={false} className="size-full object-cover" />
              {/* The frame is the crop. Its wide outline dims everything that is cut away. */}
              <span
                aria-hidden
                className="pointer-events-none absolute border border-background outline-[100rem] outline-black/55 outline-solid transition-[left,top,width,height] duration-300 ease-out motion-reduce:transition-none"
                style={{ left: `${cut.left * 100}%`, top: `${cut.top * 100}%`, width: `${cut.width * 100}%`, height: `${cut.height * 100}%` }}
              />
              <span aria-hidden className="pointer-events-none absolute grid size-11 -translate-1/2 place-items-center rounded-full border-2 border-brand-foreground bg-brand/30 ring-1 ring-black/40" style={{ left: `${used.x * 100}%`, top: `${used.y * 100}%` }}>
                <span className="size-2 rounded-full bg-brand-foreground ring-1 ring-black/40" />
              </span>
            </div>
            <div className="mt-2 grid grid-cols-5 gap-2">
              {photos.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={item === photo}
                  aria-label={item.alt}
                  onClick={() => {
                    setPhoto(item)
                    setPoint(centre(item))
                  }}
                  className={cn("aspect-4/3 overflow-hidden outline-none focus-visible:ring-3 focus-visible:ring-ring/50", item === photo ? "ring-2 ring-foreground ring-offset-2 ring-offset-background" : "opacity-60 transition-opacity hover:opacity-100")}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={samplePhoto(item.name)} alt="" className="size-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="@container flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pb-1">
            <SegmentedControl aria-label="Where to cut" value={mode} onValueChange={(value) => setMode(value as string)}>
              <SegmentedControlItem value="point">Around your point</SegmentedControlItem>
              <SegmentedControlItem value="middle">From the middle</SegmentedControlItem>
            </SegmentedControl>
            <p role="status" className="flex items-center gap-2 text-sm">
              {kept === list.length ? <CheckIcon className="size-4 text-success" aria-hidden /> : <TriangleAlertIcon className="size-4 text-warning" aria-hidden />}
              {photo.subject} is whole in {kept} of {list.length}
            </p>
          </div>
          {frame(formats.banner, "w-full")}
          {/* The widths are worked out so that all three columns end on the same line at every size. */}
          <div className="flex gap-3 [--h:calc((100cqw-16.32px)/2.0025)]">
            {frame(formats.story, "w-[calc(var(--h)*0.5625)] shrink-0")}
            <div className="flex w-[calc((var(--h)-12px)*0.64)] shrink-0 flex-col gap-3">
              {frame(formats.square, "w-full")}
              {frame(formats.wide, "w-full")}
            </div>
            {frame(formats.portrait, "w-[calc(var(--h)*0.8)] shrink-0")}
          </div>
        </div>
      </div>
    </section>
  )
}
