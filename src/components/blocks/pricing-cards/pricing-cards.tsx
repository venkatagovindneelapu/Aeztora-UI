"use client"

import * as React from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tray, TrayFooter } from "@/components/ui/tray"

import { plans, type Billing } from "./data"
import { PlanColumn } from "./plan-column"

export function PricingCards() {
  const [billing, setBilling] = React.useState<Billing>("yearly")

  return (
    <section
      aria-labelledby="pricing-title"
      className="w-full bg-background text-foreground"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-lg">
            <h2
              id="pricing-title"
              className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              Pay for the people who track time
            </h2>
            <p className="mt-3 text-base text-pretty text-muted-foreground">
              Clients, contractors who only read reports and your bookkeeper
              never count as a seat.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
            <ToggleGroup
              variant="tray"
              size="lg"
              required
              aria-label="How often you pay"
              value={[billing]}
              onValueChange={(value) => setBilling(value[0] as Billing)}
            >
              <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
              <ToggleGroupItem value="yearly">Yearly</ToggleGroupItem>
            </ToggleGroup>
            <p className="order-last text-sm text-muted-foreground sm:order-first">
              Yearly saves you two months
            </p>
          </div>
        </div>

        {/* In the dark a lifted sheet is the lighter one, so the tray steps down to the card colour. */}
        <Tray className="mt-10 dark:bg-card">
          <div className="grid gap-1 lg:grid-cols-3 lg:grid-rows-[repeat(4,auto)]">
            {plans.map((plan) => (
              <PlanColumn key={plan.id} plan={plan} billing={billing} />
            ))}
          </div>
          <TrayFooter className="flex-wrap justify-between gap-x-6 gap-y-1 px-5 py-2.5 text-sm max-sm:gap-y-3 sm:px-6">
            <p>
              <span className="inline-block">
                Every plan starts with 21 days free.
              </span>{" "}
              <span className="inline-block">No card needed.</span>
            </p>
            <p>
              <span className="inline-block">
                Schools and charities pay half.
              </span>{" "}
              <a
                href="#"
                className="inline-block rounded-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                Ask for the discount
              </a>
            </p>
          </TrayFooter>
        </Tray>
      </div>
    </section>
  )
}
