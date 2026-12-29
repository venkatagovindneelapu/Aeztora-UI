"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const WORD = [..."TAVERN"]
/** How far each letter was pushed away, in hundredths of the letter size. The two at the ends stay. */
const pushed = [0, 9, -7, 11, -8, 0]

/** Space the word by eye. The score compares it with the spacing that is in the font. */
export function SpacingGame({ weight, className }: { weight: number; className?: string }) {
  const [moved, setMoved] = React.useState(pushed)
  const [ours, setOurs] = React.useState(false)
  const drag = React.useRef({ x: 0, from: 0, size: 100 })
  const [held, setHeld] = React.useState(-1)
  const off = moved.reduce((sum, value) => sum + Math.abs(value), 0)
  const score = Math.max(0, Math.round(100 - off * 2.6))
  const set = (index: number, value: number) => {
    setOurs(false)
    setMoved(moved.map((old, i) => (i === index ? Math.min(24, Math.max(-24, value)) : old)))
  }

  return (
    <article className={cn("@container flex min-w-0 flex-col justify-between gap-4 bg-background p-5 sm:p-6", className)}>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <h3 className="font-medium">Space it by eye</h3>
        <p aria-live="polite" className="text-muted-foreground">{ours ? "Ours" : <><span className="font-medium text-foreground tabular-nums">{score}</span> of 100</>}</p>
      </div>
      <div className="flex justify-center font-heading text-[23cqw] leading-none select-none" style={{ fontWeight: weight }}>
        {WORD.map((letter, i) => {
          const fixed = i === 0 || i === WORD.length - 1
          const style = { translate: `${ours ? 0 : moved[i] / 100}em 0`, marginLeft: i === 1 || i === 2 ? "-0.06em" : undefined }
          if (fixed) return <span key={i} style={style}>{letter}</span>
          return (
            <span
              key={i}
              role="slider"
              tabIndex={0}
              aria-label={`Letter ${letter}, place ${i + 1}`}
              aria-valuemin={-24}
              aria-valuemax={24}
              aria-valuenow={Math.round(moved[i])}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId)
                drag.current = { x: event.clientX, from: moved[i], size: parseFloat(getComputedStyle(event.currentTarget).fontSize) }
                setHeld(i)
              }}
              onPointerMove={(event) => held === i && set(i, drag.current.from + ((event.clientX - drag.current.x) / drag.current.size) * 100)}
              onPointerUp={() => setHeld(-1)}
              onPointerCancel={() => setHeld(-1)}
              onKeyDown={(event) => {
                const way = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
                if (!way) return
                event.preventDefault()
                set(i, moved[i] + way)
              }}
              className={cn("cursor-ew-resize touch-none outline-none hover:text-brand focus-visible:text-brand", held === i ? "text-brand" : "transition-[translate,color] duration-500 motion-reduce:transition-none")}
              style={style}
            >
              {letter}
            </span>
          )
        })}
      </div>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" aria-pressed={ours} onClick={() => setOurs(!ours)}>{ours ? "Show mine" : "Show ours"}</Button>
        <Button size="sm" variant="ghost" onClick={() => { setMoved(pushed); setOurs(false) }}>Mix again</Button>
      </div>
    </article>
  )
}
