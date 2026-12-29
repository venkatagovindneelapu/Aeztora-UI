"use client"

import * as React from "react"
import { GripHorizontalIcon } from "lucide-react"

import { samplePhoto } from "@/lib/sample-photos"

/** The loose sheet. `stops` are the lines it can rest on, from the top of the notes, in pixels. */
export function Cover({ stops, open, onOpen }: { stops: number[]; open: number; onOpen: (open: number) => void }) {
  const [at, setAt] = React.useState<number>()
  const grip = React.useRef(0)
  const rest = stops[Math.min(open, stops.length - 1)] ?? 0
  const end = stops[stops.length - 1] ?? 0
  const by: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }

  const drop = () => {
    if (at === undefined) return
    const near = stops.reduce((best, stop, i) => (Math.abs(stop - at) < Math.abs(stops[best] - at) ? i : best), 0)
    setAt(undefined)
    onOpen(near)
  }

  return (
    <div className="pointer-events-none absolute inset-y-0 right-0 left-[36%] overflow-hidden sm:left-[38%]">
      <div className={`absolute inset-x-0 top-0 h-full ${at === undefined ? "transition-transform duration-450 ease-[cubic-bezier(0.3,1.1,0.4,1)] motion-reduce:transition-none" : ""}`} style={{ transform: `translateY(${at ?? rest}px)` }}>
        {/* Sample photo. The sheet can also be plain paper. */}
        <img src={samplePhoto("garden-before")} alt="" draggable={false} className="absolute inset-0 size-full object-cover shadow-overlay" />
        <div
          role="slider"
          tabIndex={0}
          aria-label="Cover sheet. Pull it down to see the next answer"
          aria-orientation="vertical"
          aria-valuemin={0}
          aria-valuemax={stops.length - 1}
          aria-valuenow={open}
          aria-valuetext={`${open} of ${stops.length - 1} answers open`}
          className="pointer-events-auto relative flex h-12 cursor-grab touch-none items-center justify-center gap-2 border-b bg-card text-sm font-medium outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:ring-inset active:cursor-grabbing"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            grip.current = event.clientY - rest
            setAt(rest)
          }}
          onPointerMove={(event) => at !== undefined && setAt(Math.max(0, Math.min(end, event.clientY - grip.current)))}
          onPointerUp={drop}
          onPointerCancel={drop}
          onKeyDown={(event) => {
            if (!by[event.key]) return
            event.preventDefault()
            onOpen(Math.max(0, Math.min(stops.length - 1, open + by[event.key])))
          }}
        >
          <GripHorizontalIcon className="size-5 text-muted-foreground" />
          Pull me down
        </div>
      </div>
    </div>
  )
}
