"use client"

import * as React from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

import { pictureOf } from "./data"

/** Three places for the pictures, in the order they were tapped. */
export function Slots({ picked, wrong, tries, calm }: { picked: string[]; wrong: boolean; tries: number; calm: boolean }) {
  return (
    <motion.ol key={tries} aria-label="Your pictures" animate={tries && !calm ? { x: [0, -16, 13, -8, 5, 0] } : undefined} transition={{ duration: 0.45 }} className="grid grid-cols-3 gap-2 sm:gap-3">
      {[0, 1, 2].map((place) => {
        const picture = pictureOf(picked[place] ?? "")
        return (
          <li key={place} className={cn("relative aspect-square border-2 border-dashed", wrong ? "border-destructive" : place === picked.length ? "border-brand" : "border-foreground/25")}>
            {picture ? (
              <motion.img key={picture.id} initial={calm ? false : { scale: 0.4, opacity: 0, rotate: -10 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 420, damping: 22 }} src={picture.src} alt={picture.name} className="absolute -inset-0.5 size-[calc(100%+4px)] max-w-none object-cover" />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center font-heading text-4xl font-semibold text-foreground/25 sm:text-6xl">{place + 1}</span>
            )}
          </li>
        )
      })}
    </motion.ol>
  )
}
