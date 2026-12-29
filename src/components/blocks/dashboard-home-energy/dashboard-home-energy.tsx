"use client"

import * as React from "react"
import { MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Slider } from "@/components/ui/slider"

import { appliances, clock, playDay, total, usual, type Hour } from "./data"
import { DayBars } from "./day-bars"
import { PowerFlow } from "./power-flow"

/** Says in one line where the power comes from. */
function headline(now: Hour) {
  if (now.grid > 0.05) return now.battery < -0.05 ? "The battery helps, the grid does the rest" : "You are buying power"
  if (now.grid < -0.05) return "More sun than you need, the rest is sold"
  if (now.battery > 0.05) return "The sun runs the house and fills the battery"
  if (now.battery > -0.05) return "The sun covers everything"
  return now.hour < 12 ? "The house runs on yesterday's sun" : "The house runs on the sun of this afternoon"
}

export function DashboardHomeEnergy() {
  const [hour, setHour] = React.useState(11)
  const [starts, setStarts] = React.useState(usual)
  const day = playDay(starts)
  const now = day[hour]
  const cost = total(day, (item) => item.cost)
  const before = total(playDay(usual), (item) => item.cost)
  const own = 1 - total(day, (item) => Math.max(0, item.grid)) / total(day, (item) => item.house)
  const money = { style: "currency", currency: "USD" } as const
  const facts = [
    { name: "Made", value: total(day, (item) => item.sun), unit: "kWh" },
    { name: "Used", value: total(day, (item) => item.house), unit: "kWh" },
    { name: "Own power", value: own * 100, unit: "%" },
  ]

  return (
    <section aria-labelledby="home-energy-title" className="mx-auto w-full max-w-md px-4 py-6 sm:max-w-xl lg:max-w-6xl lg:px-6 lg:py-10">
      <div className="grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-6 lg:self-start">
          <p className="text-sm text-muted-foreground">Tuesday, <span className="tabular-nums">{clock(hour)}</span></p>
          <h1 id="home-energy-title" aria-live="polite" className="mt-1 min-h-[2.4em] font-heading text-3xl leading-tight font-semibold tracking-tight text-balance lg:text-4xl">
            {headline(now)}
          </h1>
          <div className="pt-5 lg:pt-8">
            <PowerFlow now={now} />
          </div>
        </div>

        <div className="pt-8 lg:pt-0">
          <DayBars day={day} hour={hour} onHour={setHour} />
          <Slider aria-label="Hour of the day" className="mt-2" min={0} max={23} value={hour} formatValue={clock} onValueChange={(value) => setHour(Number(value))} />
          <div aria-hidden className="mt-1 grid grid-cols-4 text-xs text-muted-foreground tabular-nums">
            {[0, 6, 12, 18].map((item) => <span key={item}>{clock(item)}</span>)}
          </div>
          <ul aria-label="Colours" className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <li className="flex items-center gap-1.5"><i aria-hidden className="size-2 bg-chart-2" />From the sun</li>
            <li className="flex items-center gap-1.5"><i aria-hidden className="size-2 bg-chart-3" />From the battery</li>
            <li className="flex items-center gap-1.5"><i aria-hidden className="size-2 bg-chart-1" />From the grid</li>
            <li className="flex items-center gap-1.5"><i aria-hidden className="h-0.5 w-3 bg-chart-2" />Sun on the roof</li>
          </ul>

          <dl className="mt-6 grid grid-cols-3 border-y py-4">
            {facts.map((fact) => (
              <div key={fact.name}>
                <dt className="text-xs text-muted-foreground">{fact.name}</dt>
                <dd className="mt-0.5 font-heading text-2xl font-semibold tracking-tight">
                  <NumberTicker value={fact.value} format={{ maximumFractionDigits: fact.unit === "%" ? 0 : 1 }} />
                  <span className="ml-1 text-xs font-medium text-muted-foreground">{fact.unit}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex items-end justify-between gap-4 pt-6">
            <h2 className="font-heading text-lg font-medium">When should it run?</h2>
            <p className="text-right text-sm" aria-live="polite">
              <span className="font-heading text-2xl font-semibold tracking-tight"><NumberTicker value={cost} format={money} /></span>{" "}
              <span className="text-muted-foreground">for today</span>
            </p>
          </div>
          <ul className="mt-2 divide-y border-t">
            {appliances.map((item) => {
              const start = starts[item.id]
              const move = (by: number) => {
                const next = Math.max(6, Math.min(24 - item.hours, start + by))
                setStarts({ ...starts, [item.id]: next })
                setHour(next)
              }
              return (
                <li key={item.id} className="flex items-center gap-3 py-3 text-sm">
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{item.name}</span>
                    <span className="block text-muted-foreground">{item.power} kW for {item.hours} hours</span>
                  </span>
                  <Button variant="outline" size="icon-lg" aria-label={`${item.name}, one hour earlier`} disabled={start <= 6} onClick={() => move(-1)}><MinusIcon /></Button>
                  <span className="w-14 text-center font-medium tabular-nums">{clock(start)}</span>
                  <Button variant="outline" size="icon-lg" aria-label={`${item.name}, one hour later`} disabled={start >= 24 - item.hours} onClick={() => move(1)}><PlusIcon /></Button>
                </li>
              )
            })}
          </ul>
          <div className="flex min-h-12 items-center justify-between gap-4 border-t pt-3 text-sm">
            <p className="text-muted-foreground">
              {before - cost > 0.01 ? <span className="text-success">You save ${(before - cost).toFixed(2)} a day like this.</span> : "Move them to sunny hours and the day gets cheaper."}
            </p>
            <Button variant="outline" size="sm" onClick={() => { setStarts({ car: 10, wash: 13, dishes: 15 }); setHour(12) }}>Use the sun</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
