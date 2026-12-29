"use client"

import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { cn } from "@/lib/utils"

import { priceOf, type Billing, type Plan } from "./data"

/**
 * Four rows that line up with the plans beside it (a subgrid), so prices, buttons and lists share a line
 * however long the text above them is.
 */
export function PlanColumn({
  plan,
  billing,
}: {
  plan: Plan
  billing: Billing
}) {
  const price = priceOf(plan, billing)

  return (
    <section
      aria-labelledby={`plan-${plan.id}`}
      className={cn(
        "grid min-w-0 gap-y-5 rounded-lg p-5 sm:p-6 lg:row-span-4 lg:grid-rows-subgrid",
        plan.recommended &&
          "bg-card text-card-foreground shadow-raised ring-1 ring-foreground/10 dark:bg-accent"
      )}
    >
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <h3 id={`plan-${plan.id}`} className="text-base font-semibold">
            {plan.name}
          </h3>
          {plan.recommended ? (
            <span className="text-xs text-muted-foreground">
              Most teams take this
            </span>
          ) : null}
        </div>
        <p className="mt-1 text-pretty text-muted-foreground">{plan.text}</p>
      </div>

      <div>
        <p className="flex items-baseline gap-2">
          <NumberTicker
            value={price.month}
            format={{
              style: "currency",
              currency: "USD",
              maximumFractionDigits: 0,
            }}
            className="text-4xl font-semibold tracking-tight"
          />
          <span className="text-muted-foreground">
            {plan.per ? `${plan.per} a month` : "a month"}
          </span>
        </p>
        <p className="mt-1 text-muted-foreground tabular-nums">
          {billing === "yearly" ? (
            <>
              ${price.year} billed once a year,{" "}
              <span className="font-medium text-foreground">
                ${price.saved} less
              </span>
            </>
          ) : (
            "Billed each month, stop when you like"
          )}
        </p>
      </div>

      <Button
        size="lg"
        variant={plan.recommended ? "default" : "outline"}
        className="w-full"
      >
        {plan.action}
      </Button>

      <div>
        <dl className="divide-y divide-foreground/10 border-y border-foreground/10">
          {plan.facts.map((fact) => (
            <div key={fact.name} className="flex justify-between gap-4 py-2">
              <dt className="text-muted-foreground">{fact.name}</dt>
              <dd className="font-medium tabular-nums">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 font-medium">{plan.lead}</p>
        <ul className="mt-2.5 grid gap-2">
          {plan.features.map((feature) => (
            <li key={feature} className="flex gap-2">
              <CheckIcon
                aria-hidden
                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
              />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
