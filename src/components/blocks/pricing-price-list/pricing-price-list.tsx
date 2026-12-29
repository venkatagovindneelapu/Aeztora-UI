"use client"

import * as React from "react"

import { BillingSwitch } from "@/components/ui/billing-switch"
import { CurrencyProvider, CurrencySwitch } from "@/components/ui/currency-switch"

import { currencies, plans, YEAR_MONTHS } from "./data"
import { PlanLine } from "./plan-line"

const site = plans[1].month.USD
const periods = [
  { value: "monthly", label: "Monthly", months: 1, price: site },
  { value: "yearly", label: "Yearly", months: 12, price: site * YEAR_MONTHS },
]

/** Prices as large as headlines. One line is open at a time. */
export function PricingPriceList() {
  const [open, setOpen] = React.useState<string | null>("site")
  const [period, setPeriod] = React.useState("monthly")

  return (
    <CurrencyProvider currencies={currencies}>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div className="max-w-md">
            <h2 className="font-heading text-2xl font-semibold tracking-tight">Prices</h2>
            <p className="mt-2 text-pretty text-muted-foreground">Plumbline keeps every drawing on site up to date. You pay for the site, not for each pair of boots on it.</p>
          </div>
          <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
            <BillingSwitch periods={periods} value={period} onValueChange={setPeriod} showMonths={false} className="w-full sm:w-64" />
            <CurrencySwitch size="sm" className="h-11 w-full *:h-auto *:min-h-11 *:px-3 sm:w-auto" />
          </div>
        </div>

        <div className="mt-10 border-t border-foreground/60">
          {plans.map((plan) => (
            <PlanLine key={plan.id} plan={plan} open={open === plan.id} byYear={period === "yearly"} onOpenChange={(next) => setOpen(next ? plan.id : null)} />
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">Moving between plans takes effect at once. We count the days and only bill the difference.</p>
      </section>
    </CurrencyProvider>
  )
}
