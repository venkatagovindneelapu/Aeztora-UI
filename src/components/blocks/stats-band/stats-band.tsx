"use client"

import * as React from "react"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { inWords, offline, reports, uptime, type Comparison } from "./data"
import { YearStrip } from "./year-strip"

function ComparisonRow({ item }: { item: Comparison }) {
  const top = Math.max(...item.bars.map((bar) => bar.amount))

  return (
    <div className="grid gap-x-8 gap-y-4 border-t py-6 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-end">
      <dl>
        <dt className="text-sm text-muted-foreground">{item.label}</dt>
        <dd className="mt-1 text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
          {item.value}
        </dd>
        <dd className="mt-1.5 text-sm text-pretty text-muted-foreground lg:min-h-[2lh]">
          {item.context}
        </dd>
      </dl>
      <dl className="grid grid-cols-[4.25rem_minmax(0,1fr)_2.25rem] items-center gap-x-3 gap-y-1.5 text-xs sm:pb-0.5">
        {item.bars.map((bar, i) => (
          <div key={bar.label} className="col-span-3 grid grid-cols-subgrid items-center">
            <dt className="text-muted-foreground">{bar.label}</dt>
            <dd className="contents">
              <span
                aria-hidden
                style={{ width: `${(bar.amount / top) * 100}%` }}
                className={`h-2 rounded-xs transition-[width] duration-250 motion-reduce:transition-none ${i === 0 ? "bg-foreground" : "bg-foreground/20"}`}
              />
              <span className="text-right font-medium tabular-nums">
                {bar.text}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function StatsBand() {
  const [year, setYear] = React.useState(reports[reports.length - 1].year)
  const report = reports.find((item) => item.year === year) ?? reports[0]

  return (
    <section
      aria-labelledby="stats-band-title"
      className="w-full bg-background px-4 py-14 text-foreground sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b pb-5">
          <h2
            id="stats-band-title"
            className="text-xl font-semibold tracking-tight"
          >
            How the network did, good or bad
          </h2>
          <Tabs value={year} onValueChange={(value) => setYear(`${value}`)}>
            <TabsList aria-label="Year">
              {reports.map((item) => (
                <TabsTrigger
                  key={item.year}
                  value={item.year}
                  className="px-3 tabular-nums"
                >
                  {item.year}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="mt-8 grid gap-x-16 gap-y-12 lg:mt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="flex flex-col">
            <dl>
              <dt className="text-sm text-muted-foreground">
                Of {year} online
              </dt>
              <dd className="mt-1 text-6xl font-semibold tracking-[-0.045em] tabular-nums sm:text-8xl">
                {uptime(report)}
                <span className="text-[0.6em] font-medium text-muted-foreground">
                  %
                </span>
              </dd>
              <dd className="mt-5 max-w-md text-pretty text-muted-foreground sm:text-lg">
                <span className="font-medium text-foreground">
                  {inWords(offline(report))} without internet.
                </span>{" "}
                {report.story}
              </dd>
            </dl>
            <YearStrip report={report} />
          </div>
          <div>
            {report.comparisons.map((item) => (
              <ComparisonRow key={item.id} item={item} />
            ))}
          </div>
        </div>

        <p className="mt-10 border-t pt-4 text-xs text-pretty text-muted-foreground lg:mt-12">
          Skein is a broadband co-op owned by 6,120 households. Measured at 4,300
          member routers, 1 January to 31 December {year}. UK averages come from
          the regulator.
        </p>
      </div>
    </section>
  )
}
