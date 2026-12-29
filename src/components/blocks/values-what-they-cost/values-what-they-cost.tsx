"use client"

import * as React from "react"

import { NumberTicker } from "@/components/ui/number-ticker"
import { cn } from "@/lib/utils"

import { rules } from "./data"

const euro = { style: "currency", currency: "EUR", maximumFractionDigits: 0 } as const

/** Company values with a price on each. Take one away and the page says what that would have meant. */
export function ValuesWhatTheyCost() {
  const [gone, setGone] = React.useState<string[]>([])
  const sum = rules.reduce((total, rule) => total + (gone.includes(rule.id) ? 0 : rule.cost), 0)
  const saved = rules.reduce((total, rule) => total + rule.cost, 0) - sum

  return (
    <section aria-labelledby="cost-title" className="w-full overflow-hidden bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-12 gap-y-2">
          <h2 id="cost-title" className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
            What our values have cost us
          </h2>
          <p className="text-sm text-muted-foreground">Selby Prams, 2020 to 2026. Press one to take it away.</p>
        </div>

        <ul className="mt-8 border-t-2 border-foreground">
          {rules.map((rule) => {
            const away = gone.includes(rule.id)
            return (
              <li key={rule.id} className="border-b">
                <button
                  type="button"
                  aria-pressed={!away}
                  onClick={() => setGone(away ? gone.filter((id) => id !== rule.id) : [...gone, rule.id])}
                  className="group grid w-full items-center gap-x-12 gap-y-3 py-6 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:py-7 lg:grid-cols-[minmax(0,1fr)_auto]"
                >
                  <span className="lg:order-2">
                    <span className={cn("relative inline-block font-heading text-6xl leading-[0.95] font-semibold tracking-[-0.055em] tabular-nums transition-colors duration-300 sm:text-8xl lg:text-9xl", away ? "text-muted-foreground/60" : "group-hover:text-brand")}>
                      {rule.price}
                      <span aria-hidden className={cn("absolute inset-x-[-1%] top-[52%] h-1 origin-left bg-foreground transition-transform duration-400 ease-out motion-reduce:transition-none sm:h-1.5", away ? "scale-x-100" : "scale-x-0")} />
                    </span>
                  </span>
                  <span className="grid lg:order-1">
                    <span className="font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{rule.name}</span>
                    <span className="mt-2 grid max-w-xl text-pretty">
                      <span aria-hidden={away} className={cn("col-start-1 row-start-1 text-muted-foreground transition-opacity duration-300", away && "opacity-0")}>
                        {rule.when}
                      </span>
                      <span aria-hidden={!away} className={cn("col-start-1 row-start-1 transition-opacity duration-300", !away && "opacity-0")}>
                        {rule.without}
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <div aria-live="polite" className="grid items-end gap-x-12 gap-y-4 border-t-2 border-foreground pt-6 lg:grid-cols-[minmax(0,1fr)_auto]">
          <p className="max-w-xl text-lg text-pretty lg:pb-3">
            {gone.length === 0 ? "This is what it came to. We would pay it again." : gone.length === rules.length ? "Richer by €408,800, and a company like you have seen before." : "Money we would have now, if we had looked away."}
          </p>
          <NumberTicker value={gone.length === 0 ? sum : saved} format={euro} className="font-heading text-6xl leading-none font-semibold tracking-[-0.055em] sm:text-8xl lg:text-9xl" />
        </div>
      </div>
    </section>
  )
}
