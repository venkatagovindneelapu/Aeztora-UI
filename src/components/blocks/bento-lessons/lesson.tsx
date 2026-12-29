"use client"

import type * as React from "react"
import { CheckIcon } from "lucide-react"
import { motion } from "motion/react"
import { Pattern } from "@/components/ui/pattern"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/** One square of the exercise sheet. The stamp lands once the answer is right. */
export function Lesson({ task, subject, done, className, children }: { task: string; subject: string; done: boolean; className?: string; children: React.ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <article className={cn("relative flex min-h-72 min-w-0 flex-col overflow-hidden bg-background p-5", className)}>
      <Pattern variant="grid" size={20} className="opacity-60" />
      <header className="relative">
        <p className="text-xs text-muted-foreground">{subject}</p>
        <h3 className="mt-0.5 font-heading text-lg leading-tight font-semibold tracking-tight text-balance">{task}</h3>
      </header>
      <div className="relative flex flex-1 flex-col justify-end pt-4">{children}</div>
      {done && (
        <motion.span
          role="status"
          className="pointer-events-none absolute top-3 right-3 grid size-16 place-items-center rounded-full border-2 border-success bg-background text-success"
          initial={reduce ? false : { scale: 2.4, opacity: 0, rotate: 10 }}
          animate={{ scale: 1, opacity: 1, rotate: -14 }}
          transition={{ type: "spring", stiffness: 520, damping: 24 }}
        >
          <span className="absolute inset-1 rounded-full border border-dashed border-success/60" aria-hidden />
          <CheckIcon aria-hidden className="size-7" strokeWidth={2.5} />
          <span className="sr-only">Right</span>
        </motion.span>
      )}
    </article>
  )
}
