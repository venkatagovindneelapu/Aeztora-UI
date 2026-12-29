"use client"

import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { ANY, choices, type Field } from "./data"

/** A word in the sentence with a real select lying invisibly on top, so it works with keyboard, screen reader and phone. */
export function Word({ field, value, onChange }: { field: Field; value: string; onChange: (value: string) => void }) {
  const { label, options } = choices[field]
  return (
    <span className={cn("relative inline-flex max-w-full items-baseline border-b-2 transition-colors hover:border-brand has-focus-visible:border-brand has-focus-visible:ring-3 has-focus-visible:ring-ring/50", value === ANY ? "border-foreground/30 text-muted-foreground" : "border-foreground")}>
      <span aria-hidden>{options.find(([id]) => id === value)?.[1]}</span>
      <ChevronDownIcon aria-hidden className="ml-1 size-[0.5em] shrink-0 self-center text-muted-foreground" />
      <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)} className="absolute inset-0 size-full cursor-pointer appearance-none bg-popover text-base text-popover-foreground opacity-0">
        {options.map(([id, word]) => (
          <option key={id} value={id}>
            {word}
          </option>
        ))}
      </select>
    </span>
  )
}
