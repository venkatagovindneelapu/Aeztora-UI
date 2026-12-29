"use client"

import { cn } from "@/lib/utils"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

import { colors, type ColorId } from "./data"

/** Paint colors as dots. Arrow keys move between them. */
export function ColorDots({
  ids,
  value,
  onChange,
  size = "sm",
  ...label
}: {
  ids: ColorId[]
  value: ColorId
  onChange: (color: ColorId) => void
  size?: "sm" | "lg"
  "aria-label"?: string
  "aria-labelledby"?: string
}) {
  return (
    <RadioGroup
      value={value}
      onValueChange={(next) => onChange(next as ColorId)}
      className={cn("flex w-fit", size === "sm" ? "gap-1.5" : "gap-2.5")}
      {...label}
    >
      {ids.map((id) => (
        <label
          key={id}
          title={colors[id].name}
          style={{ "--paint": colors[id].value } as React.CSSProperties}
          className={cn(
            "relative rounded-sm p-[3px] ring-1 ring-transparent transition-shadow duration-150 hover:ring-foreground/30 has-focus-visible:outline-3 has-focus-visible:outline-ring/50 has-data-checked:ring-[1.5px] has-data-checked:ring-foreground motion-reduce:transition-none",
            size === "sm" ? "size-5.5 after:absolute after:-inset-1" : "size-9"
          )}
        >
          <RadioGroupItem value={id} aria-label={colors[id].name} className="absolute inset-0 z-1 size-full opacity-0" />
          <span aria-hidden className="block size-full rounded-full bg-(--paint) ring-1 ring-foreground/15 ring-inset" />
        </label>
      ))}
    </RadioGroup>
  )
}
