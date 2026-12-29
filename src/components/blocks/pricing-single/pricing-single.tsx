"use client"

import * as React from "react"

import { Tray, TraySheet } from "@/components/ui/tray"

import { Compare } from "./compare"
import { Guarantee } from "./guarantee"
import {
  groups,
  MONTHLY,
  questions,
  YEARLY_A_MONTH,
  type Billing,
} from "./included"
import { PricePanel } from "./price-panel"

const total = groups.reduce((sum, group) => sum + group.items.length, 0)
const numbered = groups.map((group, at) => ({
  ...group,
  from: groups.slice(0, at).reduce((sum, before) => sum + before.items.length, 0),
}))

export function PricingSingle() {
  const [billing, setBilling] = React.useState<Billing>("yearly")

  return (
    <section
      aria-labelledby="single-title"
      className="w-full bg-background text-foreground"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end">
          <h2
            id="single-title"
            className="max-w-2xl text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl"
          >
            One plan. Nothing held back for later.
          </h2>
          <p className="text-base text-pretty text-muted-foreground">
            Contact Sheet is a portfolio site, a proofing room and a print
            store for working photographers. You get all of it on day one.
          </p>
        </div>

        <Tray className="mt-10 grid lg:mt-14 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <PricePanel billing={billing} onBillingChange={setBilling} />

          <TraySheet className="flex flex-col p-0">
            <div className="flex items-center justify-between gap-4 border-b px-5 py-2.5 sm:px-6">
              <h3 className="flex min-h-7 items-center font-medium">
                Everything is included
              </h3>
              <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase tabular-nums">
                {total} of {total}
              </p>
            </div>
            <div className="grid flex-1 sm:grid-cols-3 sm:divide-x">
              {numbered.map((group) => (
                <section
                  key={group.id}
                  aria-labelledby={`single-${group.id}`}
                  className="px-5 pt-5 pb-2 max-sm:not-last:border-b sm:px-6"
                >
                  <h4
                    id={`single-${group.id}`}
                    className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase"
                  >
                    {group.title}
                  </h4>
                  <ul className="mt-2 divide-y">
                    {group.items.map((item, at) => (
                      <li key={item.name} className="flex gap-3 py-3">
                        <span className="w-5 shrink-0 pt-0.5 font-mono text-xs text-muted-foreground tabular-nums">
                          {String(group.from + at + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-medium">{item.name}</span>
                          <span className="block text-muted-foreground">
                            {item.detail}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <Compare price={billing === "yearly" ? YEARLY_A_MONTH : MONTHLY} />
          </TraySheet>
        </Tray>

        {/* The same two columns again, so each answer stands under the list it is about. */}
        <div className="mt-10 grid gap-x-2 gap-y-10 lg:mt-12 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:pr-1">
          <div className="lg:pr-8">
            <Guarantee />
          </div>
          <dl className="grid gap-y-6 sm:grid-cols-3 sm:divide-x sm:border-l">
            {questions.map((item) => (
              <div key={item.q} className="text-sm sm:px-6">
                <dt className="font-medium text-balance">{item.q}</dt>
                <dd className="mt-1.5 text-pretty text-muted-foreground">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
