"use client"

import * as React from "react"
import { PlusIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"

/** Reads "1h 30", "1:30", "90 min", "1.5 hours" or "45". A bare number means minutes. Gives null when it can't. */
function parseDuration(text: string): number | null {
  const clean = text.trim().toLowerCase().replace(/,/g, ".").replace(/\band\b/g, " ")
  if (!clean) return null
  const clock = clean.match(/^(\d{1,3}):([0-5]\d)$/)
  if (clock) return Number(clock[1]) * 60 + Number(clock[2])
  const bare = clean.match(/^\d+(\.\d+)?$/)
  if (bare) return Math.round(Number(clean))
  const parts = clean.match(/^(?:(\d+(?:\.\d+)?)\s*h(?:ours?|rs?)?)?\s*(?:(\d+(?:\.\d+)?)\s*(?:m(?:in(?:ute)?s?)?)?)?$/)
  if (!parts || (!parts[1] && !parts[2])) return null
  return Math.round(Number(parts[1] ?? 0) * 60 + Number(parts[2] ?? 0))
}

/** Writes minutes as "1 h 30 min". */
function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return [hours && `${hours} h`, (rest || !hours) && `${rest} min`].filter(Boolean).join(" ")
}

function DurationInput({
  value,
  defaultValue = 0,
  onValueChange,
  label,
  hideLabel = false,
  max = 240,
  step = 15,
  blocks = true,
  quick = [5, 15, 30],
  disabled = false,
  className,
  id,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  /** The length in minutes. */
  value?: number
  defaultValue?: number
  onValueChange?: (minutes: number) => void
  /** The name of the field. */
  label: string
  /** Keeps the name for screen readers only. */
  hideLabel?: boolean
  /** The longest length, in minutes. */
  max?: number
  /** Minutes per block, and per press of an arrow key. */
  step?: number
  /** Small blocks to paint the length on. */
  blocks?: boolean
  /** Buttons that add minutes. An empty list leaves them out. */
  quick?: number[]
  disabled?: boolean
}) {
  const ownId = React.useId()
  const fieldId = id ?? ownId
  const [inner, setInner] = React.useState(defaultValue)
  const [draft, setDraft] = React.useState<string | null>(null)
  const minutes = value ?? inner
  const understood = draft === null || draft.trim() === "" ? minutes : parseDuration(draft)
  const wrong = understood === null
  const tooLong = !wrong && understood > max

  function change(next: number) {
    const safe = Math.min(max, Math.max(0, next))
    setInner(safe)
    onValueChange?.(safe)
  }

  return (
    <div data-slot="duration-input" className={cn("grid w-full min-w-0 gap-3", disabled && "opacity-50", className)} {...props}>
      <div className="grid gap-1.5">
        <label htmlFor={fieldId} className={hideLabel ? "sr-only" : "text-sm font-medium"}>
          {label}
        </label>
        <div
          className={cn(
            "flex h-9 min-w-0 items-center rounded-lg border border-input shadow-control transition-[border-color,box-shadow] has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50 dark:bg-input/30",
            (wrong || tooLong) && "border-destructive has-[input:focus-visible]:border-destructive has-[input:focus-visible]:ring-destructive/25"
          )}
        >
          <input
            id={fieldId}
            autoComplete="off"
            disabled={disabled}
            placeholder="1h 30"
            aria-invalid={wrong || tooLong || undefined}
            aria-describedby={`${fieldId}-read`}
            value={draft ?? formatDuration(minutes)}
            onFocus={(event) => event.currentTarget.select()}
            onChange={(event) => {
              setDraft(event.target.value)
              const typed = parseDuration(event.target.value)
              if (typed !== null) change(typed)
            }}
            onBlur={() => setDraft(null)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && draft !== null) {
                event.preventDefault()
                setDraft(null)
              }
              if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return
              event.preventDefault()
              setDraft(null)
              change((event.key === "ArrowUp" ? Math.floor(minutes / step) + 1 : Math.ceil(minutes / step) - 1) * step)
            }}
            className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm tabular-nums outline-none placeholder:text-muted-foreground pointer-coarse:text-base"
          />
          {/* What the field makes of the words, while someone is typing them. */}
          <span
            id={`${fieldId}-read`}
            aria-live="polite"
            className={cn("shrink-0 pr-3 text-xs text-muted-foreground tabular-nums", (wrong || tooLong) && "text-destructive")}
          >
            {wrong ? "Try 1h 30 or 90 min" : tooLong ? `${formatDuration(max)} at most` : draft !== null ? `= ${formatDuration(minutes)}` : null}
          </span>
        </div>
      </div>

      {blocks ? <Blocks minutes={minutes} max={max} step={step} label={label} disabled={disabled} onPaint={(next) => { setDraft(null); change(next) }} /> : null}

      {quick.length ? (
        <div className="flex flex-wrap items-center gap-1.5">
          {quick.map((amount) => (
            <Button key={amount} type="button" variant="outline" size="sm" disabled={disabled || minutes >= max} onClick={() => { setDraft(null); change(minutes + amount) }} aria-label={`Add ${formatDuration(amount)}`}>
              <PlusIcon data-icon="inline-start" />
              {amount}
            </Button>
          ))}
          <Button type="button" variant="ghost" size="sm" className="ml-auto text-muted-foreground" disabled={disabled || minutes === 0} onClick={() => { setDraft(null); change(0) }}>
            Clear
          </Button>
        </div>
      ) : null}
    </div>
  )
}

/** One small block per step, grouped by the hour. A part of a step fills a part of its block. */
function Blocks({
  minutes,
  max,
  step,
  label,
  disabled,
  onPaint,
}: {
  minutes: number
  max: number
  step: number
  label: string
  disabled: boolean
  onPaint: (minutes: number) => void
}) {
  const painting = React.useRef(false)
  const count = Math.ceil(max / step)
  const perHour = Math.max(1, Math.round(60 / step))
  const hours = Array.from({ length: Math.ceil(count / perHour) }, (_, hour) => hour)

  function paint(event: React.PointerEvent<HTMLDivElement>) {
    const cells = [...event.currentTarget.querySelectorAll<HTMLElement>("[data-block]")]
    const first = cells[0]?.getBoundingClientRect()
    // Left of the first block means nothing at all, so the length can be painted back to zero.
    if (first && event.clientX < first.left + first.width * 0.2) return onPaint(0)
    const passed = cells.filter((cell) => cell.getBoundingClientRect().left <= event.clientX).length
    onPaint(Math.min(max, passed * step))
  }

  return (
    <div
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={`${label}, in blocks of ${step} minutes`}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={minutes}
      aria-valuetext={formatDuration(minutes)}
      aria-disabled={disabled || undefined}
      data-slot="duration-input-blocks"
      className={cn(
        "flex touch-pan-y gap-2 rounded-md outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50",
        disabled ? "pointer-events-none" : "cursor-pointer"
      )}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        painting.current = true
        paint(event)
      }}
      onPointerMove={(event) => painting.current && paint(event)}
      onPointerUp={() => (painting.current = false)}
      onPointerCancel={() => (painting.current = false)}
      onKeyDown={(event) => {
        const next = { ArrowRight: minutes + step, ArrowUp: minutes + step, ArrowLeft: minutes - step, ArrowDown: minutes - step, Home: 0, End: max }[event.key]
        if (next === undefined) return
        event.preventDefault()
        onPaint(next)
      }}
    >
      {hours.map((hour) => (
        <div key={hour} className="grid min-w-0 flex-1 gap-1">
          <div className="flex gap-0.5">
            {Array.from({ length: perHour }, (_, index) => {
              const start = (hour * perHour + index) * step
              const share = Math.min(1, Math.max(0, (minutes - start) / step))
              return (
                <span key={index} data-block className="relative h-8 flex-1 overflow-hidden rounded-xs bg-foreground/8 ring-1 ring-foreground/5 ring-inset">
                  <span
                    className="absolute inset-0 origin-left bg-foreground transition-transform duration-200 ease-out motion-reduce:transition-none"
                    style={{ transform: `scaleX(${share})`, transitionDelay: `${index * 25}ms` }}
                  />
                </span>
              )
            })}
          </div>
          <span className={cn("text-[0.7rem] tabular-nums transition-colors", minutes >= (hour + 1) * 60 ? "text-foreground" : "text-muted-foreground")}>
            {hour + 1} h
          </span>
        </div>
      ))}
    </div>
  )
}

export { DurationInput, formatDuration, parseDuration }
