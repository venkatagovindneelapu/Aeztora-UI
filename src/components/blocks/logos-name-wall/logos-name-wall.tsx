"use client"

import * as React from "react"
import { SearchIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Spotlight } from "@/components/ui/spotlight"

import { customers, trades, type Customer } from "./data"

const matches = (customer: Customer, words: string) =>
  `${customer.name} ${customer.town} ${customer.trade} ${customer.since}`.toLowerCase().includes(words)

export function LogosNameWall() {
  const [text, setText] = React.useState("Port Ellis")
  const [near, setNear] = React.useState<Customer>(customers.find((customer) => customer.town === "Port Ellis") ?? customers[0])
  const words = text.trim().toLowerCase()
  const found = customers.filter((customer) => matches(customer, words))

  return (
    <section aria-labelledby="name-wall-title" className="relative w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <Spotlight tone="foreground" strength={0.09} size={560} edge={false} />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-end gap-x-12 gap-y-6 md:grid-cols-[minmax(0,1fr)_22rem]">
          <h2 id="name-wall-title" className="flex items-baseline gap-4 font-heading text-lg font-medium">
            <span className="text-6xl font-semibold tracking-tighter tabular-nums sm:text-8xl">{customers.length}</span>
            <span className="max-w-44 leading-snug">customers, and we left nobody out</span>
          </h2>
          <div>
            <label htmlFor="name-wall-search" className="text-sm text-muted-foreground">
              Is somebody from your town here?
            </label>
            <div className="mt-1 flex items-center gap-2 border-b-2 border-foreground/40 focus-within:border-foreground">
              <SearchIcon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
              <input
                id="name-wall-search"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="A name, a town, a year"
                className="h-11 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-muted-foreground"
              />
              {text ? (
                <Button variant="ghost" size="icon" aria-label="Clear the search" onClick={() => setText("")}>
                  <XIcon />
                </Button>
              ) : null}
            </div>
          </div>
        </div>

        <ul className="mt-10 text-[1.6rem] leading-[1.32] font-semibold tracking-tight sm:mt-14 sm:text-4xl sm:leading-[1.28] lg:text-[2.65rem]">
          {customers.map((customer) => {
            const on = words !== "" && found.includes(customer)
            return (
              <li key={customer.name} className="inline-block whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => setText(customer.town)}
                  onPointerEnter={() => setNear(customer)}
                  onFocus={() => setNear(customer)}
                  aria-label={`${customer.name}, ${customer.town}. Show all from ${customer.town}`}
                  className={cn(
                    "inline text-left transition-colors duration-200 outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/60",
                    words === "" && "text-muted-foreground",
                    words !== "" && (on ? "text-foreground" : "text-foreground/25")
                  )}
                >
                  {customer.name}
                </button>
                <span aria-hidden className={cn("px-[0.28em] font-normal", words === "" ? "text-foreground/30" : "text-foreground/10")}>
                  /
                </span>{" "}
              </li>
            )
          })}
        </ul>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t pt-5">
          <div role="group" aria-label="Show one trade" className="flex flex-wrap gap-x-5 gap-y-1">
            {trades.map((trade) => {
              const on = words === trade.toLowerCase()
              return (
                <button
                  key={trade}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setText(on ? "" : trade)}
                  className={cn(
                    "h-8 border-b text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    on ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
                  )}
                >
                  {trade}
                </button>
              )
            })}
          </div>
          <p role="status" className="min-h-5 text-sm tabular-nums">
            {found.length === 0 ? (
              <>
                Nobody from there yet. <a href="#" className="underline underline-offset-4">Be the first</a>
              </>
            ) : (
              <>
                {words ? (
                  <span className="mr-4 border-r pr-4">
                    <NumberTicker value={found.length} className="font-medium" /> {found.length === 1 ? "fits" : "fit"}
                  </span>
                ) : null}
                <span className="font-medium">{near.name}</span>
                <span className="text-muted-foreground">, {near.town}, with Halfpenny since {near.since}</span>
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
