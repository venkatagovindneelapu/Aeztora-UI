"use client"

import * as React from "react"
import { animate } from "motion/react"
import { cn } from "@/lib/utils"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

type Unit = {
  id: string
  /** The short form shown in the field, such as "cm". */
  label: string
  /** The full word for screen readers, such as "centimetres". */
  name?: string
  /** How many of the base unit fit in one of these. Inches with a base of centimetres: 2.54. */
  factor?: number
  /** For units that need more than a factor, such as degrees. */
  toBase?: (value: number) => number
  fromBase?: (value: number) => number
  /** The smallest step on the ruler and for the arrow keys. */
  step?: number
  /** How many steps lie between two numbers on the ruler. */
  major?: number
  /** Digits after the point. */
  decimals?: number
}

const TICK = 9
const round = (value: number, decimals = 0) => Number(value.toFixed(decimals))
const fromBase = (unit: Unit, base: number) => (unit.fromBase ? unit.fromBase(base) : base / (unit.factor ?? 1))
const toBase = (unit: Unit, value: number) => (unit.toBase ? unit.toBase(value) : value * (unit.factor ?? 1))

function UnitInput({
  units,
  unit,
  defaultUnit = units[0].id,
  onUnitChange,
  value,
  defaultValue = 0,
  onValueChange,
  min = -Infinity,
  max = Infinity,
  ruler = true,
  label,
  note,
  disabled = false,
  className,
  id,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  /** The units people can switch between. The first one is used at the start. */
  units: Unit[]
  /** The id of the unit in use. Share it between fields to switch them together. */
  unit?: string
  defaultUnit?: string
  onUnitChange?: (unit: string) => void
  /** Always in the base unit, whatever unit is on screen. */
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  /** Limits, in the base unit. */
  min?: number
  max?: number
  /** Shows a ruler that people can drag. */
  ruler?: boolean
  /** The name of the field. */
  label: string
  /** A line under the ruler, made from the value in the base unit. */
  note?: (value: number) => React.ReactNode
  disabled?: boolean
}) {
  const ownId = React.useId()
  const fieldId = id ?? ownId
  const [innerUnit, setInnerUnit] = React.useState(defaultUnit)
  const [innerValue, setInnerValue] = React.useState(defaultValue)
  const [draft, setDraft] = React.useState<string | null>(null)
  const active = units.find((item) => item.id === (unit ?? innerUnit)) ?? units[0]
  const base = value ?? innerValue
  const { step = 1, decimals = 0 } = active
  const shown = round(fromBase(active, base), decimals)

  function setBase(next: number) {
    const safe = Math.min(max, Math.max(min, next))
    setInnerValue(safe)
    onValueChange?.(safe)
  }

  function type(text: string) {
    setDraft(text)
    const typed = parseFloat(text.replace(",", "."))
    if (!Number.isNaN(typed)) setBase(toBase(active, typed))
  }

  const input = (
    <input
      id={fieldId}
      inputMode="decimal"
      autoComplete="off"
      disabled={disabled}
      value={draft ?? String(shown)}
      onFocus={(event) => event.currentTarget.select()}
      onChange={(event) => type(event.target.value)}
      onBlur={() => setDraft(null)}
      onKeyDown={(event) => {
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return
        event.preventDefault()
        setDraft(null)
        const jump = step * (event.shiftKey ? 10 : 1) * (event.key === "ArrowUp" ? 1 : -1)
        setBase(toBase(active, round(shown + jump, decimals)))
      }}
      className={cn(
        "w-0 min-w-0 flex-1 bg-transparent tabular-nums outline-none",
        ruler ? "h-10 text-3xl font-semibold tracking-tight" : "h-full pl-2.5 text-sm pointer-coarse:text-base"
      )}
    />
  )

  const unitPicker =
    units.length > 1 ? (
      <SegmentedControl
        size="sm"
        value={active.id}
        disabled={disabled}
        aria-label={`Unit for ${label}`}
        onValueChange={(next) => {
          setDraft(null)
          setInnerUnit(String(next))
          onUnitChange?.(String(next))
        }}
      >
        {units.map((item) => (
          <SegmentedControlItem key={item.id} value={item.id} aria-label={item.name}>
            {item.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    ) : (
      <span className="pr-2.5 text-sm text-muted-foreground">{active.label}</span>
    )

  if (!ruler) {
    return (
      <div data-slot="unit-input" className={cn("grid w-full min-w-0 grid-cols-[minmax(0,1fr)] gap-1.5", disabled && "opacity-50", className)} {...props}>
        <label htmlFor={fieldId} className="text-sm font-medium">
          {label}
        </label>
        <div
          className={cn(
            "flex h-9 items-center gap-2 rounded-lg border border-input shadow-control transition-[border-color,box-shadow] has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50 dark:bg-input/30",
            units.length > 1 && "pr-1"
          )}
        >
          {input}
          {unitPicker}
        </div>
      </div>
    )
  }

  return (
    <div
      data-slot="unit-input"
      className={cn(
        "w-full min-w-0 overflow-hidden rounded-xl border bg-card shadow-raised transition-[border-color,box-shadow] has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50",
        disabled && "opacity-50",
        className
      )}
      {...props}
    >
      <div className="px-4 pt-3">
        <label htmlFor={fieldId} className="text-sm text-muted-foreground">
          {label}
        </label>
        <div className="flex items-center gap-3">
          {input}
          {unitPicker}
        </div>
      </div>
      <Ruler key={active.id} unit={active} value={shown} disabled={disabled} onDrag={(next) => setBase(toBase(active, next))} onStart={() => setDraft(null)} />
      {note ? (
        <p aria-live="polite" className="border-t bg-muted/40 px-4 py-2 text-xs text-muted-foreground tabular-nums">
          {note(base)}
        </p>
      ) : null}
    </div>
  )
}

/** Marks that slide under a fixed needle. The field next to it does the same job for the keyboard. */
function Ruler({
  unit,
  value,
  disabled,
  onDrag,
  onStart,
}: {
  unit: Unit
  value: number
  disabled: boolean
  onDrag: (value: number) => void
  onStart: () => void
}) {
  const { step = 1, major = 10, decimals = 0 } = unit
  const calm = useReducedMotion()
  const [at, setAt] = React.useState(value)
  const from = React.useRef(value)
  const drag = React.useRef<{ x: number; value: number } | null>(null)

  // Typing and arrow keys let the ruler run to its new place. A finger moves it directly.
  React.useEffect(() => {
    const run = animate(from.current, value, {
      duration: calm || drag.current ? 0 : 0.35,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (next) => {
        from.current = next
        setAt(next)
      },
    })
    return () => run.stop()
  }, [value, calm])

  const middle = Math.round(at / step)
  const marks = Array.from({ length: 81 }, (_, index) => middle - 40 + index)

  return (
    <div
      aria-hidden
      data-slot="unit-input-ruler"
      className={cn(
        "relative h-14 touch-pan-y overflow-hidden select-none animate-in fade-in-0 motion-reduce:animate-none",
        disabled ? "pointer-events-none" : "cursor-ew-resize"
      )}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = { x: event.clientX, value }
        onStart()
      }}
      onPointerMove={(event) => {
        if (!drag.current) return
        const moved = Math.round((drag.current.x - event.clientX) / TICK) * step
        onDrag(round(drag.current.value + moved, decimals))
      }}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
    >
      <div className="absolute inset-y-0 left-1/2">
        {marks.map((mark) => {
          const big = mark % major === 0
          const half = major % 2 === 0 && mark % (major / 2) === 0
          return (
            <span
              key={mark}
              className="absolute bottom-0 flex h-full w-0 flex-col items-center justify-end"
              style={{ transform: `translateX(${(mark - at / step) * TICK}px)` }}
            >
              {big ? <span className="mb-1 text-[0.7rem] text-muted-foreground tabular-nums">{round(mark * step, decimals)}</span> : null}
              <span className={cn("w-px shrink-0", big ? "h-5 bg-foreground/50" : half ? "h-3.5 bg-foreground/30" : "h-2 bg-foreground/20")} />
            </span>
          )
        })}
      </div>
      <span className="absolute bottom-0 left-1/2 h-8 w-0.5 -translate-x-1/2 bg-brand" />
    </div>
  )
}

export { UnitInput, type Unit }
