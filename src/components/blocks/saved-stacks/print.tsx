"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import type { Print as PrintData } from "./data"

/** A photo with a paper edge. The same print moves between stack, page and loose pile. */
export function Print({ print, className, turn = 0 }: { print: PrintData; className?: string; turn?: number }) {
  const calm = useReducedMotion()
  return (
    <motion.span
      layoutId={calm ? undefined : `print-${print.id}`}
      initial={false}
      animate={{ rotate: turn }}
      transition={calm ? { duration: 0 } : { type: "spring", stiffness: 170, damping: 23 }}
      className={cn("block overflow-hidden border-[5px] border-card bg-card dark:border-foreground/90 shadow-raised ring-1 ring-foreground/15 dark:ring-background/60 sm:border-[7px]", className)}
    >
      <img src={samplePhoto(print.photo)} alt="" className="size-full object-cover" />
    </motion.span>
  )
}
