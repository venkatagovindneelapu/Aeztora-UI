"use client"

import * as React from "react"
import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { WORDS } from "./data"

/** Five radio buttons that look like stars, so the arrow keys work by themselves. */
export function StarPicker({ value, onValueChange, label, invalid }: { value: number; onValueChange: (value: number) => void; label: string; invalid: boolean }) {
  const name = React.useId()
  const [hover, setHover] = React.useState(0)
  const shown = hover || value
  return (
    <fieldset aria-invalid={invalid || undefined} className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <legend className="sr-only">{label}</legend>
      <div className="-ml-1 flex" onPointerLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((star) => (
          <label key={star} onPointerEnter={() => setHover(star)} className="cursor-pointer rounded-lg p-1 has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
            <input type="radio" name={name} value={star} checked={value === star} onChange={() => onValueChange(star)} className="sr-only" aria-label={`${star} ${star === 1 ? "star" : "stars"}, ${WORDS[star].toLowerCase()}`} />
            <StarIcon aria-hidden className={cn("size-8 transition-[color,fill,scale] duration-150 motion-reduce:transition-none", star <= shown ? "fill-brand text-brand" : "text-muted-foreground/60", star === hover && "motion-safe:scale-115")} />
          </label>
        ))}
      </div>
      <span aria-hidden className={cn("text-sm", shown ? "font-medium" : "text-muted-foreground")}>
        {shown ? WORDS[shown] : "Tap a star"}
      </span>
    </fieldset>
  )
}
