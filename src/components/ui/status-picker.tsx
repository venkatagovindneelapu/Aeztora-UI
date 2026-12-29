"use client"

import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Kbd } from "@/components/ui/kbd"

type PickerStatus = {
  value: string
  label: string
  /** How far along this is, from 0 to 1. At 1 the mark becomes a tick. */
  progress: number
  /** Drawn as a broken ring, for things nobody has planned yet. */
  open?: boolean
  /** Drawn as a cross, for things that will not happen. */
  stopped?: boolean
}

const RING = 2 * Math.PI * 6.25
const PIE = 2 * Math.PI * 2

/** The mark of a status: a ring that fills like a clock, then a tick. It turns from one state into the next. */
function StatusMark({ status, className, ...props }: React.ComponentProps<"svg"> & { status: PickerStatus }) {
  const done = status.progress >= 1 && !status.stopped
  const full = done || status.stopped
  const moves = "transition-[stroke-dashoffset,stroke-dasharray,opacity,scale] duration-300 ease-out motion-reduce:transition-none"
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      data-slot="status-mark"
      className={cn(
        "size-4 shrink-0 transition-colors duration-300 motion-reduce:transition-none",
        done ? "text-success" : status.stopped || status.open ? "text-muted-foreground" : status.progress > 0 ? "text-warning" : "text-foreground",
        className
      )}
      {...props}
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" strokeDasharray={status.open ? `${RING / 16} ${RING / 16}` : `${RING} 0`} />
      {/* A thick stroke on a small circle is a pie. */}
      <circle
        cx="8"
        cy="8"
        r="2"
        stroke="currentColor"
        strokeWidth="4"
        strokeDasharray={PIE}
        strokeDashoffset={PIE * (1 - (full ? 1 : status.progress))}
        transform="rotate(-90 8 8)"
        className={moves}
      />
      <circle cx="8" cy="8" r="6.5" fill="currentColor" style={{ transformOrigin: "8px 8px", scale: full ? 1 : 0.4 }} className={cn(moves, !full && "opacity-0")} />
      <path d="M4.9 8.2l2.1 2.1 4.1-4.4" pathLength={1} strokeDasharray={1} strokeDashoffset={done ? 0 : 1} stroke="var(--background)" strokeWidth="1.6" className={cn(moves, done && "delay-100", !done && "opacity-0")} />
      <path d="M5.7 5.7l4.6 4.6M10.3 5.7l-4.6 4.6" stroke="var(--background)" strokeWidth="1.6" className={cn(moves, !status.stopped && "opacity-0")} />
    </svg>
  )
}

/** A small button with the status of one thing. It opens the list, and the keys 1 to 9 pick from it. */
function StatusPicker({
  statuses,
  value,
  defaultValue,
  onValueChange,
  iconOnly = false,
  label = "Status",
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "value" | "defaultValue" | "children"> & {
  statuses: PickerStatus[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Only the mark, for rows in a list. The word is still read out. */
  iconOnly?: boolean
  /** What this is the status of, for screen readers. */
  label?: string
}) {
  const [inner, setInner] = React.useState(defaultValue ?? statuses[0]?.value)
  const [open, setOpen] = React.useState(false)
  const chosen = value ?? inner
  const current = statuses.find((status) => status.value === chosen) ?? statuses[0]

  function choose(next: string) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
    setOpen(false)
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        data-slot="status-picker"
        aria-label={`${label}: ${current?.label}`}
        render={<Button variant={iconOnly ? "ghost" : "outline"} size={iconOnly ? "icon" : "default"} {...props} />}
        className={className}
      >
        {current ? <StatusMark status={current} /> : null}
        {iconOnly ? null : current?.label}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="min-w-48"
        onKeyDown={(event) => {
          const hit = statuses[Number(event.key) - 1]
          if (!hit) return
          event.preventDefault()
          choose(hit.value)
        }}
      >
        <DropdownMenuRadioGroup value={chosen} onValueChange={choose}>
          {statuses.map((status, index) => (
            <MenuPrimitive.RadioItem
              key={status.value}
              value={status.value}
              data-slot="status-picker-item"
              className="flex h-8 cursor-default items-center gap-2.5 rounded-md px-2 text-sm outline-none select-none focus:bg-accent data-checked:font-medium"
            >
              <StatusMark status={status} />
              <span className="flex-1">{status.label}</span>
              {index < 9 ? (
                <Kbd aria-hidden className={cn("pointer-coarse:hidden", status.value === chosen && "bg-primary text-primary-foreground")}>
                  {index + 1}
                </Kbd>
              ) : null}
            </MenuPrimitive.RadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { StatusPicker, StatusMark, type PickerStatus }
