"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

import { Checkbox } from "@/components/ui/checkbox"
import { QuantityStepper } from "@/components/ui/quantity-stepper"
import { bookings, dishes, prep, type Ticket } from "./data"

/** What is left of each dish. The bar is what the open tickets will still take. */
export function LeftPage({ left, tickets, onLeft }: { left: Record<string, number>; tickets: Ticket[]; onLeft: (dish: string, count: number) => void }) {
  return (
    <ul className="mx-auto max-w-3xl divide-y border-y text-sm">
      {dishes.map((dish) => {
        const ordered = tickets.flatMap((ticket) => ticket.lines).filter((line) => line.dish === dish).reduce((sum, line) => sum + line.count, 0)
        const short = left[dish] < ordered
        return (
          <li key={dish} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3 sm:grid-cols-[1fr_10rem_auto]">
            <span className="leading-tight">
              <span className={cn("block font-medium", !left[dish] && "text-muted-foreground line-through")}>{dish}</span>
              <span className={cn("text-muted-foreground", short && "text-destructive")}>{!left[dish] ? "Sold out" : short ? `${ordered - left[dish]} too few for the open tickets` : `${ordered} on open tickets`}</span>
            </span>
            <span aria-hidden className="flex gap-0.5 max-sm:hidden">
              {Array.from({ length: 15 }, (_, index) => (
                <span key={index} className={cn("h-4 flex-1", index < Math.min(ordered, left[dish]) ? "bg-warning" : index < left[dish] ? "bg-foreground/40" : "bg-foreground/10")} />
              ))}
            </span>
            <QuantityStepper label={`${dish} left`} min={0} max={99} value={left[dish]} onValueChange={(count) => onLeft(dish, count)} />
          </li>
        )
      })}
    </ul>
  )
}

export function PrepPage({ done, onDone }: { done: string[]; onDone: (id: string) => void }) {
  return (
    <ul className="mx-auto max-w-3xl divide-y border-y text-sm">
      {prep.map((job) => (
        <li key={job.id}>
          <label className="flex min-h-14 cursor-pointer items-center gap-4 has-data-checked:text-muted-foreground has-data-checked:line-through">
            <Checkbox checked={done.includes(job.id)} onCheckedChange={() => onDone(job.id)} />
            <span className="flex-1 font-medium">{job.what}</span>
            <span className="text-muted-foreground">{job.who}</span>
            <span className="w-12 text-right tabular-nums">{job.by}</span>
          </label>
        </li>
      ))}
    </ul>
  )
}

export function BookingsPage() {
  const most = Math.max(...bookings.map((booking) => booking.people))
  return (
    <ul className="mx-auto max-w-3xl divide-y border-y text-sm">
      {bookings.map((booking) => (
        <li key={booking.at + booking.name} className="grid min-h-14 grid-cols-[3.5rem_1fr_auto] items-center gap-4 sm:grid-cols-[3.5rem_8rem_1fr_auto]">
          <span className="font-semibold tabular-nums">{booking.at}</span>
          <span className="font-medium">{booking.name}</span>
          <span className="truncate text-muted-foreground max-sm:hidden">{booking.note}</span>
          <span className="flex items-center gap-2 tabular-nums">
            <span aria-hidden className="flex gap-0.5">
              {Array.from({ length: most }, (_, seat) => (
                <span key={seat} className={cn("size-2 rounded-full", seat < booking.people ? "bg-foreground" : "bg-foreground/12")} />
              ))}
            </span>
            <span className="w-14 text-right">{booking.people} people</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
