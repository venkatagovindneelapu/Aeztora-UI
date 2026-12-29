"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Slider } from "@/components/ui/slider"

import { Cheque } from "./cheque"
import { FULL_DAYS, LAST_DAY, products, refund } from "./refund"

export function LogosRefundCheque() {
  const [name, setName] = React.useState("Soraya Lind")
  const [product, setProduct] = React.useState(products[1])
  const [days, setDays] = React.useState(64)
  const amount = refund(product.price, days)

  return (
    <section aria-labelledby="cheque-title" className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <h2 id="cheque-title" className="max-w-3xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          We already wrote your cheque
        </h2>

        <div className="mt-10 sm:mt-12">
          <Cheque name={name} amount={amount} days={days} />
        </div>

        <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1.4fr)]">
          <div>
            <label htmlFor="cheque-name" className="text-sm text-muted-foreground">
              Your name
            </label>
            <input
              id="cheque-name"
              value={name}
              maxLength={34}
              autoComplete="off"
              onChange={(event) => setName(event.target.value)}
              className="mt-1 h-11 w-full border-b-2 border-foreground/40 bg-transparent text-lg outline-none focus:border-foreground"
            />
          </div>
          <div role="group" aria-label="What you bought">
            <p className="text-sm text-muted-foreground">You bought</p>
            <div className="mt-1 grid">
              {products.map((item) => {
                const on = item.id === product.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setProduct(item)}
                    className={cn(
                      "flex h-9 items-center justify-between border-b text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      on ? "border-foreground font-medium" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <span>{item.name}</span>
                    <span className="tabular-nums">${item.price.toLocaleString("en-US")}</span>
                  </button>
                )
              })}
            </div>
          </div>
          <div>
            <p className="flex items-baseline justify-between text-sm text-muted-foreground">
              You slept on it for
              <span className="text-lg font-medium text-foreground tabular-nums">{days} days</span>
            </p>
            <Slider
              aria-label="Days of use"
              className="mt-4"
              min={1}
              max={LAST_DAY}
              value={days}
              formatValue={(value) => `${value} days`}
              marks={[
                { value: FULL_DAYS, label: "100" },
                { value: 365, label: "1 year" },
                { value: LAST_DAY, label: "2 years" },
              ]}
              onValueChange={(value) => setDays(Array.isArray(value) ? value[0] : value)}
            />
            <p className="mt-2 text-sm text-pretty text-muted-foreground">
              Everything back for 100 days. After that a little less each day, for two years. We collect it, and you pay nothing for that.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
