"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRightIcon, Undo2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { QuantityStepper } from "@/components/ui/quantity-stepper"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { backAt, cabins, DAYS, old, priceOf, rules, sailings, type Trip } from "./data"
import { Ticket } from "./ticket"

const paid = priceOf(old)

export function ChangeTicket() {
  const calm = useReducedMotion()
  const [mode, setMode] = React.useState("change")
  const [trip, setTrip] = React.useState<Trip>({ ...old, sailing: "sun" })
  const [days, setDays] = React.useState(16)
  const [done, setDone] = React.useState<"changed" | "cancelled">()

  const change = (next: Partial<Trip>) => {
    const all = { ...trip, ...next }
    if (cabins.find((item) => item.id === all.cabin)!.sleeps < all.people) all.cabin = all.people > 4 ? "seat" : "inside"
    setTrip(all)
    setDone(undefined)
  }
  const same = trip.sailing === old.sailing && trip.people === old.people && trip.cabin === old.cabin
  const cost = priceOf(trip)
  const gap = cost - paid
  const back = Math.round((paid * backAt(days)) / 100)
  const cancel = mode === "cancel"
  const amount = cancel ? -back : gap
  const said = amount > 0 ? "You pay" : amount < 0 ? "You get back" : cancel ? "Nothing comes back" : "It costs the same"

  return (
    <section aria-labelledby="change-ticket-title" className="w-full overflow-hidden bg-background py-12 text-foreground sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 id="change-ticket-title" className="font-heading text-4xl leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-6xl">
            Something came up?
          </h2>
          <SegmentedControl size="lg" value={mode} onValueChange={(value) => (setMode(String(value)), setDone(undefined))} aria-label="What do you want to do">
            <SegmentedControlItem value="change">Change it</SegmentedControlItem>
            <SegmentedControlItem value="cancel">Cancel it</SegmentedControlItem>
          </SegmentedControl>
        </header>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_13rem_minmax(0,1fr)]">
          <Ticket trip={old} total={paid} title={done === "cancelled" ? "Cancelled" : "Your ticket"} torn={done === "cancelled"} />

          <div aria-live="polite" className="flex flex-col items-center justify-center text-center">
            <p className="text-sm text-muted-foreground">{said}</p>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p key={amount} initial={calm ? { opacity: 0 } : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className={`mt-1 font-heading text-6xl leading-none font-semibold tracking-[-0.04em] tabular-nums ${amount < 0 ? "text-success" : ""}`}>
                €{Math.abs(amount)}
              </motion.p>
            </AnimatePresence>
            <ArrowRightIcon className="mt-4 size-6 text-muted-foreground max-lg:rotate-90" />
            <p className="mt-3 text-sm text-pretty text-muted-foreground">{cancel ? `${backAt(days)} percent of €${paid}` : same ? "Nothing has changed yet" : "Changing is free until a week before"}</p>
          </div>

          <div className="overflow-hidden">
            {cancel ? (
              <div className="flex h-full min-h-72 flex-col justify-between border border-dashed border-foreground/30 p-5 sm:p-7">
                <p className="text-sm text-muted-foreground">What comes back, by when you cancel</p>
                <div className="mt-6 flex items-end gap-px" role="img" aria-label={rules.map((rule) => `${rule.from} days before or earlier: ${rule.back} percent`).join(", ")}>
                  {Array.from({ length: DAYS + 1 }, (_, i) => DAYS - i).map((day) => (
                    <span key={day} className={`flex-1 transition-colors duration-200 ${day === days ? "bg-brand" : day > days ? "bg-foreground/12" : "bg-foreground/35"}`} style={{ height: 4 + backAt(day) * 1.2 }} />
                  ))}
                </div>
                <Slider aria-label="Days before you leave" className="mt-4" min={0} max={DAYS} value={DAYS - days} onValueChange={(value) => (setDays(DAYS - Number(value)), setDone(undefined))} formatValue={(value) => `${DAYS - value} days before`} />
                <p className="mt-4 font-medium tabular-nums">{days === 0 ? "On the day itself" : days === 1 ? "One day before you leave" : `${days} days before you leave`}</p>
              </div>
            ) : (
              <motion.div key={`${trip.sailing}${trip.people}${trip.cabin}`} initial={calm ? false : { y: "-28%" }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 170, damping: 22 }} className="h-full">
                <Ticket trip={trip} total={cost} title={done === "changed" ? "Your ticket now" : "Your new ticket"} fresh />
              </motion.div>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-t pt-6">
          {cancel ? (
            <p className="max-w-md text-sm text-pretty text-muted-foreground">You cannot come at all? You can also give the ticket to a friend. That is free, and possible until the evening before.</p>
          ) : (
            <div className="grid gap-5">
              <div role="group" aria-label="Day" className="flex flex-wrap gap-1.5">
                {sailings.map((item) => (
                  <Button key={item.id} size="lg" variant={trip.sailing === item.id ? "default" : "outline"} aria-pressed={trip.sailing === item.id} onClick={() => change({ sailing: item.id })}>
                    {item.day.replace(" June", "")}
                    <span className="opacity-65 tabular-nums">€{item.fare}</span>
                  </Button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <QuantityStepper label="People" min={1} max={6} value={trip.people} onValueChange={(people) => change({ people })} />
                <div role="group" aria-label="Cabin" className="flex flex-wrap gap-1.5">
                  {cabins.map((item) => (
                    <Button key={item.id} variant={trip.cabin === item.id ? "secondary" : "ghost"} aria-pressed={trip.cabin === item.id} disabled={item.sleeps < trip.people} onClick={() => change({ cabin: item.id })}>
                      {item.name}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
          <div className="flex items-center gap-2 max-sm:w-full">
            {done ? (
              <Button size="lg" variant="outline" className="h-11" onClick={() => setDone(undefined)}>
                <Undo2Icon />
                Undo
              </Button>
            ) : null}
            <Button size="lg" variant={cancel ? "destructive" : "default"} className="h-11 px-5 text-base max-sm:flex-1" disabled={!!done || (!cancel && same)} onClick={() => setDone(cancel ? "cancelled" : "changed")}>
              {done === "cancelled" ? "Cancelled" : done === "changed" ? "Changed" : cancel ? "Tear up the ticket" : "Take the new ticket"}
            </Button>
          </div>
        </div>
        <p role="status" className="mt-3 text-right text-sm text-muted-foreground">
          {done === "cancelled" ? `€${back} are back on your card in three days. You can undo this for ten minutes.` : done === "changed" ? "The old ticket no longer works. The new one is in your mail." : ""}
        </p>
      </div>
    </section>
  )
}
