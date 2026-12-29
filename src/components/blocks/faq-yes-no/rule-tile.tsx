"use client"

import * as React from "react"
import { PlusIcon } from "lucide-react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

import type { Rule, Verdict } from "./data"

const looks: Record<Verdict, string> = {
  yes: "bg-brand text-brand-foreground",
  no: "bg-foreground text-background",
  depends: "bg-muted text-foreground",
}

/** One rule. The word fills the tile, and gives way to the reason when it is pressed. */
export function RuleTile({ rule, open, calm, onToggle }: { rule: Rule; open: boolean; calm: boolean; onToggle: () => void }) {
  const id = React.useId()
  const wide = rule.verdict === "depends"
  return (
    <motion.li
      layout={calm ? false : "position"}
      initial={{ opacity: 0, scale: calm ? 1 : 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: calm ? 1 : 0.94 }}
      transition={{ type: "spring", stiffness: 360, damping: 36 }}
      className={cn("@container relative overflow-hidden rounded-lg", looks[rule.verdict], wide && "col-span-2")}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
        className="group flex h-52 w-full cursor-pointer flex-col items-start p-3.5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset sm:h-64 sm:p-5"
      >
        <span className="flex w-full items-start justify-between gap-2">
          <span className="text-[0.9375rem]/5 font-medium text-balance sm:text-lg/6">{rule.question}</span>
          <PlusIcon aria-hidden className={cn("mt-0.5 size-4 shrink-0 opacity-60 transition-[rotate,opacity] duration-250 group-hover:opacity-100 motion-reduce:transition-none", open && "rotate-45")} />
        </span>
        <span
          className={cn(
            "absolute bottom-1 left-3 origin-bottom-left font-heading leading-[0.95] font-semibold tracking-[-0.06em] whitespace-nowrap transition-[scale,translate,opacity] duration-300 ease-out motion-reduce:transition-none sm:bottom-2 sm:left-4",
            wide ? "text-[min(18.5cqw,8rem)]" : "text-[min(46cqw,9.5rem)]",
            open ? "translate-y-1/3 scale-75 opacity-0" : "group-hover:-translate-y-1"
          )}
        >
          {rule.word}
        </span>
      </button>
      <p
        id={id}
        aria-hidden={!open}
        className={cn(
          "pointer-events-none absolute inset-x-3.5 bottom-3.5 text-[0.8125rem]/[1.4] text-pretty transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none sm:inset-x-5 sm:bottom-5 sm:text-base/6",
          wide && "max-w-lg sm:text-lg/7",
          open ? "opacity-100 delay-75" : "translate-y-4 opacity-0"
        )}
      >
        <span className="mb-1.5 block font-heading text-2xl/none font-semibold tracking-tight sm:mb-3 sm:text-4xl/none">{rule.word}.</span>
        {rule.reason}
      </p>
    </motion.li>
  )
}
