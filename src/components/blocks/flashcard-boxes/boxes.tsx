"use client"

import * as React from "react"
import { animate } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { boxes } from "./data"

export type Slip = { id: string; word: string; box: number; photo?: string; rests?: boolean }

/** The slip that has just been put away starts at the big card and lands in its box. */
function Paper({ slip, from }: { slip: Slip; from: DOMRect | null }) {
  const ref = React.useRef<HTMLLIElement>(null)
  const calm = useReducedMotion()

  React.useLayoutEffect(() => {
    const node = ref.current
    if (!node || !from || calm) return
    const to = node.getBoundingClientRect()
    const x = from.left + from.width / 2 - (to.left + to.width / 2)
    const y = from.top + from.height / 2 - (to.top + to.height / 2)
    const flight = animate(node, { x: [x, 0], y: [y, 0], scale: [Math.min(from.width / to.width, 4) * 0.8, 1], rotate: [x > 0 ? 5 : -5, 0] }, { duration: 0.55, ease: [0.3, 0.9, 0.3, 1] })
    return () => flight.stop()
    // Only the first drawing flies. Later changes leave the slip where it is.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <li ref={ref} className={`relative flex h-6 shrink-0 items-center gap-2 border px-1.5 text-[0.7rem] shadow-control sm:h-8 sm:text-sm ${from ? "z-10" : ""} ${slip.rests ? "bg-muted text-muted-foreground" : "border-brand/50 bg-card font-medium"}`}>
      {slip.photo ? <img src={slip.photo} alt="" className="-ml-1.5 aspect-square h-full object-cover max-sm:hidden" /> : null}
      <span className="truncate">{slip.word}</span>
    </li>
  )
}

/** Five open boxes. What stands in them is the progress. */
export function Boxes({ slips, last, from, active }: { slips: Slip[]; last?: string; from: DOMRect | null; active?: number }) {
  return (
    <ol className="grid grid-cols-5 gap-1.5 sm:gap-4">
      {boxes.map((name, i) => {
        const own = slips.filter((slip) => slip.box === i)
        return (
          <li key={name} className="flex min-w-0 flex-col">
            <div className={`flex h-52 flex-col justify-end border-x border-b px-1 pb-1 transition-colors duration-200 sm:h-64 sm:px-1.5 sm:pb-1.5 ${active === i ? "border-brand" : "border-foreground/35"}`}>
              <ul className="flex flex-col-reverse gap-0.5" aria-label={`Box ${i + 1}, comes back ${name.toLowerCase()}`}>
                {own.map((slip) => (
                  <Paper key={slip.id} slip={slip} from={slip.id === last ? from : null} />
                ))}
              </ul>
            </div>
            <p className={`mt-2.5 text-xs font-medium text-pretty sm:text-sm ${active === i ? "text-brand" : ""}`}>{name}</p>
            <p className="text-xs text-muted-foreground tabular-nums sm:text-sm">
              {own.length}
              <span className="max-sm:sr-only">{own.length === 1 ? " word" : " words"}</span>
            </p>
          </li>
        )
      })}
    </ol>
  )
}
