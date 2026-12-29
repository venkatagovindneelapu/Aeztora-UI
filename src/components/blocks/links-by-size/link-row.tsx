"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { PlusIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { Answer } from "./answer"
import type { LinkItem } from "./data"

/** One link. Its letters and its height follow `size`, from 0 to 1. */
export function LinkRow({ link, size, note, open, onOpen }: { link: LinkItem; size: number; note: string; open: boolean; onOpen: () => void }) {
  const calm = useReducedMotion()
  const id = React.useId()
  const spring = { type: "spring", stiffness: 260, damping: 32 } as const
  const letters = {
    // Between 20px and 88px, but never wider than the column.
    fontSize: `clamp(1.25rem, ${(4.6 + size * 6).toFixed(2)}cqw, ${(1.25 + size * 4.25).toFixed(2)}rem)`,
    paddingBlock: `${(0.6 + size * 1.1).toFixed(2)}rem`,
  }

  return (
    <motion.li layout={calm ? false : "position"} transition={spring} className="border-t">
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onOpen}
          className="group flex w-full items-center gap-4 rounded-lg text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <motion.span layout={calm ? false : "position"} transition={spring} style={letters} className="min-w-0 flex-1 font-heading leading-none font-semibold tracking-tight">
            {link.name}
          </motion.span>
          <span className="hidden text-sm text-muted-foreground tabular-nums sm:block">{note}</span>
          <PlusIcon className={cn("size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:text-foreground motion-reduce:transition-none", open && "rotate-45")} />
        </button>
      </h2>
      <div id={id}>
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div initial={calm ? false : { opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.22 }} className="mb-5 rounded-xl border bg-card p-4 shadow-raised sm:p-5">
              <Answer id={link.id} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.li>
  )
}
