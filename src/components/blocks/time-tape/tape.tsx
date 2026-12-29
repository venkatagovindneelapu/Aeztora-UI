"use client"

import * as React from "react"
import { motion } from "motion/react"
import { PlusIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { clock, closes, jobOf, long, opens, type Stretch } from "./data"

const hours = Array.from({ length: (closes - opens) / 60 + 1 }, (_, i) => opens + i * 60)
const share = (minutes: number) => `${(minutes / (closes - opens)) * 100}%`

/** The day as one tape. It runs down on a phone and across on wider screens. */
export function Tape({ list, now, picked, onPick }: { list: Stretch[]; now: number; picked: string | null; onPick: (id: string) => void }) {
  const calm = useReducedMotion()
  return (
    <div className="relative h-[40rem] pl-12 sm:h-auto sm:pt-7 sm:pl-0">
      <div className="relative h-full bg-muted/50 sm:h-36">
        {hours.map((hour, i) => (
          <div
            key={hour}
            aria-hidden
            className="absolute top-(--at) right-0 left-0 border-t border-foreground/8 sm:top-0 sm:right-auto sm:bottom-0 sm:left-(--at) sm:border-t-0 sm:border-l"
            style={{ "--at": share(hour - opens) } as React.CSSProperties}
          >
            <span className={cn("absolute -left-12 -translate-y-1/2 text-xs text-muted-foreground tabular-nums sm:-top-7 sm:left-0 sm:translate-y-0", i === hours.length - 1 ? "sm:-translate-x-full" : i > 0 && "sm:-translate-x-1/2")}>{clock(hour)}</span>
          </div>
        ))}
        {list.map((item) => {
          const job = item.job ? jobOf(item.job) : null
          const length = item.to - item.from
          const on = picked === item.id
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              aria-label={`${job ? job.name : "Nothing written down"}, ${clock(item.from)} to ${item.running ? "now" : clock(item.to)}, ${long(length)}`}
              onClick={() => onPick(item.id)}
              style={{ "--at": share(item.from - opens), "--len": share(length) } as React.CSSProperties}
              className={cn(
                "absolute top-(--at) right-0 left-0 h-(--len) outline-none focus-visible:z-2 focus-visible:ring-3 focus-visible:ring-ring sm:top-0 sm:right-auto sm:bottom-0 sm:left-(--at) sm:h-auto sm:w-(--len)",
                on && "z-1 ring-2 ring-foreground ring-offset-2 ring-offset-background"
              )}
            >
              {job ? (
                <motion.span
                  key={item.job}
                  initial={calm ? false : { y: -26, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
                  className={cn("absolute inset-px flex items-start justify-between gap-2 overflow-hidden px-2.5 py-1.5 text-left text-xs sm:flex-col sm:px-2", job.fill, job.text)}
                >
                  <span className={cn("line-clamp-1 font-semibold sm:line-clamp-3", length < 34 && "sm:hidden")}>{job.name}</span>
                  <span className={cn("shrink-0 tabular-nums", length < 34 && "sm:mt-auto sm:-ml-1")}>{long(length)}</span>
                </motion.span>
              ) : (
                <span className="absolute inset-px flex items-center justify-center gap-1 border border-dashed border-warning text-xs font-medium text-warning transition-colors hover:bg-warning/10 sm:flex-col">
                  <PlusIcon className="size-3.5" />
                  <span className={cn("tabular-nums", length < 35 && "sm:hidden")}>{long(length)}</span>
                </span>
              )}
            </button>
          )
        })}
        <div aria-hidden className="absolute top-(--at) -right-1 -left-1 z-1 border-t-2 border-foreground sm:-top-1 sm:right-auto sm:-bottom-1 sm:left-(--at) sm:border-t-0 sm:border-l-2" style={{ "--at": share(now - opens) } as React.CSSProperties} />
      </div>
    </div>
  )
}
