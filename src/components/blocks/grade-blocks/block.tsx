"use client"

import * as React from "react"

import { Pattern } from "@/components/ui/pattern"

import type { Test } from "./data"

const clamp = (value: number) => Math.min(100, Math.max(0, Math.round(value)))

/** One test. Its width is its weight, its height is its mark. A test still to come can be pulled up and down. */
export function Block({ test, onMark }: { test: Test; onMark: (mark: number) => void }) {
  const [held, setHeld] = React.useState(false)
  const pull = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    onMark(clamp(((box.bottom - event.clientY) / box.height) * 100))
  }
  const keys: Record<string, number> = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }
  const ease = held ? "" : "transition-transform duration-500 ease-[cubic-bezier(0.3,1.2,0.4,1)] motion-reduce:transition-none"

  const body = (
    <>
      <span className="absolute inset-0 overflow-hidden">
        <span className={`absolute inset-0 ${ease} ${test.open ? "border-t-2 border-brand bg-brand/15" : "border-t-2 border-foreground/60 bg-foreground/12"}`} style={{ transform: `translateY(${100 - test.mark}%)` }}>
          {test.open ? <Pattern variant="diagonal" size={7} className="text-brand/35 dark:text-brand/35" /> : null}
        </span>
      </span>
      <span className={`absolute inset-0 ${ease}`} style={{ transform: `translateY(${100 - test.mark}%)` }}>
        {test.open ? <span className="absolute top-1.5 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-brand sm:top-2 sm:w-9" /> : null}
      </span>
      <span className="absolute inset-x-0 bottom-2.5 text-center font-heading text-base leading-none font-semibold tabular-nums sm:bottom-4 sm:text-3xl">{test.mark}</span>
      <span className="absolute bottom-9 left-1/2 rotate-180 [translate:-50%_0] text-xs font-medium whitespace-nowrap [writing-mode:vertical-rl] sm:bottom-14 sm:text-base">{test.name}</span>
    </>
  )
  const box = "relative h-full min-w-0"
  if (!test.open)
    return (
      <div role="img" aria-label={`${test.name}, ${test.day}: ${test.mark} out of 100, counts ${test.weight} percent`} className={box} style={{ flexGrow: test.weight, flexBasis: 0 }}>
        {body}
      </div>
    )
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-orientation="vertical"
      aria-label={`${test.name}, ${test.day}, counts ${test.weight} percent`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={test.mark}
      className={`${box} cursor-ns-resize touch-none outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/60`}
      style={{ flexGrow: test.weight, flexBasis: 0 }}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        setHeld(true)
        pull(event)
      }}
      onPointerMove={(event) => held && pull(event)}
      onPointerUp={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
      onKeyDown={(event) => {
        if (!keys[event.key]) return
        event.preventDefault()
        onMark(clamp(test.mark + keys[event.key]))
      }}
    >
      {body}
    </div>
  )
}
