"use client"

import { AnimatePresence, motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import type { Note as NoteData } from "./data"

/** One cookie as a slip of paper. When its kind is off, it drops and leaves an empty place. */
export function Note({ note, kept, turn }: { note: NoteData; kept: boolean; turn: number }) {
  const calm = useReducedMotion()
  return (
    <div className="relative min-h-36 min-w-0">
      <div className={cn("absolute inset-0 grid place-items-center border border-dashed text-sm text-muted-foreground transition-opacity", kept ? "opacity-0" : "opacity-100")} aria-hidden={kept}>
        <span>
          <span className="font-mono line-through decoration-foreground/40">{note.name}</span> is not written
        </span>
      </div>
      <AnimatePresence initial={false}>
        {kept ? (
          <motion.div
            initial={calm ? false : { y: -24, rotate: 0, opacity: 0 }}
            animate={{ y: 0, rotate: turn, opacity: 1 }}
            exit={calm ? { opacity: 0, transition: { duration: 0 } } : { y: 90, rotate: turn * 9 + 8, opacity: 0, transition: { duration: 0.32, ease: "easeIn" } }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
            className="relative flex h-full min-h-36 flex-col justify-between gap-4 bg-card p-4 shadow-floating ring-1 ring-foreground/10"
          >
            <div>
              <p className="font-mono text-lg leading-snug font-medium wrap-anywhere">
                <span className="text-muted-foreground">{note.name}=</span>
                {note.value}
              </p>
              <p className="mt-1.5 text-sm text-pretty">{note.means}</p>
            </div>
            <dl className="flex flex-wrap justify-between gap-x-4 border-t pt-2.5 text-xs">
              <div className="flex gap-1.5">
                <dt className="text-muted-foreground">Read by</dt>
                <dd className={cn(note.kind === "adverts" && "font-medium text-warning")}>{note.reader}</dd>
              </div>
              <div>
                <dt className="sr-only">Kept for</dt>
                <dd className="text-muted-foreground">{note.life}</dd>
              </div>
            </dl>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
