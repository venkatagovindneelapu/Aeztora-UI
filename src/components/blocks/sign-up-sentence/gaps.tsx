"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const line = "border-0 border-b-2 border-foreground/35 transition-colors hover:border-foreground/70 focus-within:border-brand data-[wrong]:border-destructive"

/** A gap in the sentence. It is as wide as what stands in it. */
export function TextGap({ label, hint, value, wrong, onChange, ...props }: Omit<React.ComponentProps<"input">, "onChange" | "value"> & {
  label: string
  hint: string
  value: string
  wrong?: boolean
  onChange: (value: string) => void
}) {
  return (
    <span data-wrong={wrong ? "" : undefined} className={cn(line, "relative inline-grid max-w-full align-baseline", value.length > 32 ? "text-[0.55em]" : value.length > 22 && "text-[0.72em]")}>
      <span aria-hidden className="invisible col-start-1 row-start-1 overflow-hidden px-1 whitespace-pre">{value || hint}</span>
      <input
        aria-label={label}
        aria-invalid={wrong || undefined}
        value={value}
        placeholder={hint}
        size={1}
        onChange={(event) => onChange(event.target.value)}
        className="col-start-1 row-start-1 w-full min-w-0 bg-transparent px-1 text-brand outline-none placeholder:text-muted-foreground/70"
        {...props}
      />
    </span>
  )
}

/** A gap with a few answers to choose from. */
export function ChoiceGap({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <Select value={value} onValueChange={(next) => next && onChange(String(next))}>
      <SelectTrigger
        aria-label={label}
        className={cn(line, "inline-flex h-auto max-w-full gap-2 rounded-none bg-transparent px-1 py-0 align-baseline text-[length:inherit] leading-[inherit] font-[inherit] tracking-[inherit] text-brand shadow-none data-[size=default]:h-auto enabled:hover:bg-transparent focus-visible:border-brand focus-visible:ring-0 data-popup-open:bg-transparent dark:bg-transparent dark:enabled:hover:bg-transparent dark:data-popup-open:bg-transparent [&_svg]:size-[0.5em]!")}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false} align="start">
        {options.map((option) => (
          <SelectItem key={option} value={option} className="py-2 text-base">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
