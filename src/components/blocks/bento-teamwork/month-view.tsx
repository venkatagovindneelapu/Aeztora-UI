"use client"

import * as React from "react"
import { BellIcon, BellRingIcon } from "lucide-react"

import { AvatarGroup } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { month, plans, you } from "./data"
import { Person } from "./person"
import type { Notify } from "./use-notes"

const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }

export function MonthView({ notify }: { notify: Notify }) {
  const [day, setDay] = React.useState(16)
  const [reminders, setReminders] = React.useState<number[]>([])
  const grid = React.useRef<HTMLDivElement>(null)
  const plan = plans[day]
  const reminded = reminders.includes(day)

  function onKeyDown(event: React.KeyboardEvent) {
    const next = day + (steps[event.key] ?? 0)
    if (!steps[event.key] || next < 1 || next > month.days) return
    event.preventDefault()
    setDay(next)
    grid.current?.querySelector<HTMLElement>(`[data-day="${next}"]`)?.focus()
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex-1 px-3 pt-3 pb-2 @lg/bento:flex-none @4xl/bento:flex-1">
        <div className="flex items-baseline justify-between px-2 pb-2">
          <p className="font-medium">{month.name}</p>
          <p className="text-xs text-muted-foreground">Issue 14</p>
        </div>
        <div aria-hidden className="grid grid-cols-7 text-center text-xs text-muted-foreground">
          {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((name) => (
            <span key={name} className="py-1">
              {name}
            </span>
          ))}
        </div>
        <div ref={grid} role="group" aria-label={month.name} onKeyDown={onKeyDown} className="grid grid-cols-7 gap-y-0.5">
          {Array.from({ length: month.days }, (_, i) => i + 1).map((date) => (
            <button
              key={date}
              type="button"
              data-day={date}
              tabIndex={date === day ? 0 : -1}
              aria-pressed={date === day}
              aria-label={`October ${date}${date === month.today ? ", today" : ""}${plans[date] ? `, ${plans[date].title}` : ""}`}
              onClick={() => setDay(date)}
              style={date === 1 ? { gridColumnStart: month.offset + 1 } : undefined}
              className={cn(
                "relative mx-auto grid h-8 w-9 place-items-center rounded-md tabular-nums outline-none transition-colors duration-150 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
                date === day
                  ? "bg-primary font-medium text-primary-foreground shadow-control"
                  : "hover:bg-muted",
                date < month.today && date !== day && "text-muted-foreground",
                date === month.today && date !== day && "font-semibold ring-1 ring-foreground/20"
              )}
            >
              {date}
              {plans[date] ? (
                <span
                  aria-hidden
                  className={cn(
                    "absolute bottom-1 h-0.5 w-3 rounded-xs",
                    date === day ? "bg-primary-foreground" : "bg-brand"
                  )}
                />
              ) : null}
            </button>
          ))}
        </div>
      </div>

      {/* Two cells across, the inbox next door is tall. The plans of the month fill that height. */}
      <ul className="hidden flex-1 flex-col border-t @lg/bento:flex @4xl/bento:hidden">
        {Object.entries(plans).map(([date, item]) => (
          <li key={date} className="flex flex-1 border-b last:border-b-0">
            <button
              type="button"
              aria-pressed={Number(date) === day}
              onClick={() => setDay(Number(date))}
              className="flex min-h-11 w-full items-center gap-3 px-5 text-left outline-none transition-colors hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-pressed:bg-muted motion-reduce:transition-none"
            >
              <span className="w-6 font-medium tabular-nums">{date}</span>
              <span className="min-w-0 flex-1 truncate">{item.title}</span>
              <span className="text-xs text-muted-foreground tabular-nums">{item.time}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="flex min-h-14.5 items-center gap-3 border-t px-3 py-2.5" aria-live="polite">
        {plan ? (
          <>
            <div className="min-w-0 flex-1 pl-2">
              <p className="truncate font-medium">{plan.title}</p>
              <p className="text-xs text-muted-foreground tabular-nums">
                {day} October, {plan.time}
              </p>
            </div>
            <AvatarGroup className="[--avatar-surface:var(--card)]">
              {plan.who.slice(0, 3).map((id) => (
                <Person key={id} id={id} />
              ))}
            </AvatarGroup>
            <Button
              variant="outline"
              size="icon-sm"
              aria-pressed={reminded}
              aria-label={reminded ? `Remove the reminder for ${plan.title}` : `Remind me of ${plan.title}`}
              onClick={() => {
                setReminders(reminded ? reminders.filter((item) => item !== day) : [...reminders, day])
                if (!reminded) notify({ who: you, kind: "date", text: "set a reminder for", target: plan.title })
              }}
            >
              {reminded ? <BellRingIcon className="fill-current" /> : <BellIcon />}
            </Button>
          </>
        ) : (
          <p className="px-2 text-muted-foreground">Nothing planned on {day} October</p>
        )}
      </div>
    </div>
  )
}
