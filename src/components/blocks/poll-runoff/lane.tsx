"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

/** One choice with its people in a row. A face walks to another lane when its choice leaves. */
export function Lane({
  name,
  detail,
  people,
  fresh,
  slots,
  state,
}: {
  name: string
  detail: string
  people: string[]
  /** The ones who came in this round. */
  fresh: string[]
  slots: number
  state: "in" | "last" | "out" | "won"
}) {
  const calm = useReducedMotion()
  return (
    <li className={cn("border-b py-3.5 sm:py-4", state === "out" && "py-2.5")}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className={cn("text-sm font-medium sm:text-base", state === "out" && "text-muted-foreground line-through")}>
          {name}
          <span className={cn("ml-2.5 hidden text-sm font-normal text-muted-foreground sm:inline", state === "out" && "sm:hidden")}>{detail}</span>
        </h3>
        <p className="flex items-baseline gap-3">
          {state === "last" ? <span className="text-xs text-warning">Leaves next</span> : null}
          {state === "won" ? <span className="text-xs font-medium text-success">Chosen</span> : null}
          {state === "out" ? <span className="text-sm text-muted-foreground">Out</span> : <span className="text-2xl leading-none font-semibold tabular-nums">{people.length}</span>}
        </p>
      </div>
      {state === "out" ? null : (
        <ul className="mt-2.5 flex h-8 items-center sm:h-12">
          {people.map((person) => (
            <motion.li
              key={person}
              layoutId={calm ? undefined : `voter-${person}`}
              transition={{ type: "spring", duration: 0.9, bounce: 0.18 }}
              className="flex shrink-0 justify-center"
              style={{ width: `${100 / slots}%` }}
              title={person}
            >
              {/* A plain picture, so that a face does not blink when it changes lanes. */}
              <span
                className={cn(
                  "flex size-[1.65rem] items-center justify-center overflow-hidden rounded-full bg-primary text-[0.625rem] font-medium text-primary-foreground ring-offset-2 ring-offset-background sm:size-10 sm:text-xs lg:size-11",
                  person === "You" ? "ring-2 ring-foreground" : fresh.includes(person) && "ring-2 ring-brand"
                )}
              >
                {person === "You" ? "You" : <img src={facePhoto(person)} alt={person} className="size-full object-cover" />}
              </span>
            </motion.li>
          ))}
        </ul>
      )}
    </li>
  )
}
