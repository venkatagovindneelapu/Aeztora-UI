"use client"

import { AnimatePresence, motion } from "motion/react"
import { cn } from "@/lib/utils"

import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { lineOf, sizeOf, type Tag } from "./data"

/** Where each merged word flies to, measured just before it leaves. */
export type Flight = Record<string, { x: number; y: number }>

/** Every tag as a word. The more it is used, the bigger it stands. */
export function Board({
  tags,
  picked,
  onPick,
  flight,
}: {
  tags: Tag[]
  picked: string[]
  onPick: (id: string) => void
  flight: Flight
}) {
  const still = useReducedMotion()
  const most = Math.max(...tags.map((tag) => tag.uses))
  return (
    <div role="group" aria-label="Tags" className="flex flex-wrap items-baseline gap-x-3 gap-y-2.5 sm:gap-x-6 sm:gap-y-5">
      <AnimatePresence mode="popLayout" initial={false}>
        {tags.map((tag) => {
          const on = picked.includes(tag.id)
          return (
            <motion.button
              key={tag.id}
              id={`settings-tag-${tag.id}`}
              layout={still ? false : "position"}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.4, ...flight[tag.id] }}
              transition={{ duration: still ? 0 : 0.4, ease: [0.3, 0, 0.1, 1] }}
              type="button"
              aria-pressed={on}
              onClick={() => onPick(tag.id)}
              className={cn(
                "group relative inline-flex min-h-8 items-baseline gap-1.5 px-1.5 pb-1.5 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                on ? "bg-foreground text-background" : "hover:bg-muted"
              )}
            >
              <span
                style={{ fontSize: `clamp(1rem, ${sizeOf(tag.uses, most) * 0.5}rem + 1.6vw, ${sizeOf(tag.uses, most)}rem)` }}
                className="font-heading leading-tight font-semibold tracking-tight"
              >
                {tag.name}
              </span>
              <span className={cn("text-xs tabular-nums", on ? "text-background/70" : "text-muted-foreground")}>
                {tag.uses}
                <span className="sr-only"> times</span>
              </span>
              <span
                aria-hidden
                className={cn("absolute inset-x-1.5 bottom-0 h-[3px]", lineOf(tag.tone), on && "inset-x-0")}
              />
            </motion.button>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
