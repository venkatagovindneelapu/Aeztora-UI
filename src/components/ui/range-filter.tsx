"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"

type Range = [number, number]

/** Counts how many values fall in each of `bars` equal steps between `min` and `max`. */
function toBuckets(values: number[], { min, max, bars = 30 }: { min: number; max: number; bars?: number }) {
  const buckets = Array.from({ length: bars }, () => 0)
  for (const value of values) {
    const index = Math.floor(((value - min) / (max - min)) * bars)
    // Anything past the ends counts in the outer bars, so nothing goes missing.
    buckets[Math.min(bars - 1, Math.max(0, index))] += 1
  }
  return buckets
}

function RangeFilter({
  buckets,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue = [min, max],
  onValueChange,
  onValueCommitted,
  formatValue = (number) => number.toLocaleString("en-US"),
  openEnded = false,
  inputs = true,
  labels = ["Minimum", "Maximum"],
  disabled = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  /** How many results fall in each equal step from `min` to `max`. `toBuckets` makes it from a list. */
  buckets: number[]
  min?: number
  max?: number
  step?: number
  /** The chosen lowest and highest value. Pass it with `onValueChange` to control the filter. */
  value?: Range
  /** The range at first, when the filter keeps its own state. */
  defaultValue?: Range
  /** Runs on every move of a thumb. */
  onValueChange?: (value: Range) => void
  /** Runs when a thumb is let go or a number is entered. Use it for slow work such as a search. */
  onValueCommitted?: (value: Range) => void
  /** Writes a number the way people read it, such as "$120". */
  formatValue?: (value: number) => string
  /** The highest value means "or more" and is written with a plus. */
  openEnded?: boolean
  /** Shows two fields for typing exact numbers. */
  inputs?: boolean
  /** Names of the two ends, shown above the fields and read by screen readers. */
  labels?: [string, string]
  disabled?: boolean
}) {
  const [inner, setInner] = React.useState<Range>(defaultValue)
  const [low, high] = value ?? inner
  const tallest = Math.max(...buckets, 1)
  const write = (number: number) => `${formatValue(number)}${openEnded && number >= max ? "+" : ""}`

  function change(next: Range) {
    setInner(next)
    onValueChange?.(next)
  }

  function enter(next: Range) {
    change(next)
    onValueCommitted?.(next)
  }

  return (
    <div
      data-slot="range-filter"
      data-disabled={disabled || undefined}
      className={cn("grid w-full gap-4", className)}
      {...props}
    >
      <div className="grid">
        {/* The bars stop half a thumb before each end, so a thumb always points at the right bar. */}
        <div
          aria-hidden
          data-slot="range-filter-chart"
          className={cn("mx-2 -mb-[5px] flex h-16 items-end gap-0.5", disabled && "opacity-50")}
        >
          {buckets.map((count, index) => {
            const middle = min + ((index + 0.5) / buckets.length) * (max - min)
            return (
              <span
                key={index}
                data-chosen={(middle >= low && middle <= high) || undefined}
                className="min-h-px flex-1 rounded-t-xs bg-foreground/12 transition-colors duration-150 data-chosen:bg-foreground/45 motion-reduce:transition-none"
                style={{ height: `${(count / tallest) * 100}%` }}
              />
            )
          })}
        </div>
        <Slider
          value={[low, high]}
          onValueChange={(next) => change([...(next as number[])] as Range)}
          onValueCommitted={(next) => onValueCommitted?.([...(next as number[])] as Range)}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          thumbLabels={labels}
          formatValue={write}
        />
      </div>
      {inputs ? (
        <div className="flex items-end gap-2">
          <RangeFilterInput
            label={labels[0]}
            value={low}
            text={write(low)}
            disabled={disabled}
            onEnter={(typed) => enter([Math.min(Math.max(typed, min), high), high])}
          />
          <span aria-hidden className="mb-4 h-px w-2.5 shrink-0 bg-foreground/25" />
          <RangeFilterInput
            label={labels[1]}
            value={high}
            text={write(high)}
            disabled={disabled}
            onEnter={(typed) => enter([low, Math.max(Math.min(typed, max), low)])}
          />
        </div>
      ) : null}
    </div>
  )
}

/** Shows the formatted value, and the bare number while someone is typing. */
function RangeFilterInput({
  label,
  value,
  text,
  disabled,
  onEnter,
}: {
  label: string
  value: number
  text: string
  disabled: boolean
  onEnter: (value: number) => void
}) {
  const [draft, setDraft] = React.useState<string | null>(null)
  const id = React.useId()

  return (
    <div className="grid flex-1 gap-1.5">
      <label htmlFor={id} className="text-xs leading-none text-muted-foreground">
        {label}
      </label>
      <Input
        id={id}
        inputMode="decimal"
        autoComplete="off"
        disabled={disabled}
        value={draft ?? text}
        onFocus={(event) => {
          setDraft(String(value))
          const field = event.currentTarget
          requestAnimationFrame(() => field.select())
        }}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={() => {
          const typed = parseFloat((draft ?? "").replace(/[^\d.-]/g, ""))
          if (!Number.isNaN(typed) && typed !== value) onEnter(typed)
          setDraft(null)
        }}
        onKeyDown={(event) => {
          if (event.key !== "Enter") return
          event.preventDefault()
          event.currentTarget.blur()
        }}
        className="tabular-nums"
      />
    </div>
  )
}

export { RangeFilter, toBuckets }
