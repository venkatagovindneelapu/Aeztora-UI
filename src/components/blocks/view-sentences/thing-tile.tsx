"use client"

import type * as React from "react"
import { motion } from "motion/react"

import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

import type { Prop } from "./data"

type Props = { ref?: React.Ref<HTMLLIElement>; thing: Prop; calm: boolean; onToggle: () => void }

/* `ref` is for AnimatePresence, which measures a tile before it leaves. */
export function ThingTile({ ref, thing, calm, onToggle }: Props) {
  return (
    <motion.li ref={ref} layout={!calm} initial={calm ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: calm ? 1 : 0.94, transition: { duration: calm ? 0 : 0.12 } }} transition={{ type: "spring", stiffness: 320, damping: 34 }}>
      <div className="relative aspect-square overflow-hidden border bg-muted">
        <img src={samplePhoto(thing.photo)} alt={thing.alt} className={cn("size-full object-cover transition-opacity", thing.out && "opacity-40")} />
        <span className="absolute top-0 left-0 bg-background px-2 py-1 font-mono text-xs">{thing.shelf}</span>
      </div>
      <div className="mt-2 flex items-start justify-between gap-2">
        <p className="min-w-0 text-sm">
          <span className="block truncate font-medium">{thing.name}</span>
          <span className={cn("block text-xs", thing.out ? "text-warning" : "text-muted-foreground")}>{thing.out ?? "Free to take"}</span>
        </p>
        <Button variant="outline" onClick={onToggle} aria-label={`${thing.out ? "Bring back" : "Take"} ${thing.name}`}>
          {thing.out ? "Return" : "Take"}
        </Button>
      </div>
    </motion.li>
  )
}
