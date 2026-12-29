"use client"

import * as React from "react"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { FooterLinks } from "./footer-links"
import { HARBOURS, height, rising, turns, writeHour } from "./tide"
import { TideCurve } from "./tide-curve"
import { Waterline } from "./waterline"

/** The tide of the day over the links. The name at the bottom stands in the same water. */
export function FooterTides() {
  const [id, setId] = React.useState("harra")
  const [hour, setHour] = React.useState(9.5)
  const harbour = HARBOURS.find((item) => item.id === id)!
  const water = height(harbour, hour)

  return (
    <footer className="w-full overflow-hidden border-t bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">Today&apos;s water</h2>
            <p className="mt-1 text-sm text-muted-foreground">Slide along the day before you plan your crossing.</p>
          </div>
          <div className="flex w-full flex-wrap items-center gap-x-6 gap-y-3 sm:w-auto">
            <Select items={HARBOURS.map(({ id: value, name }) => ({ value, label: name }))} value={id} onValueChange={(value) => setId(value as string)}>
              <SelectTrigger aria-label="Harbour" className="h-9! w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {HARBOURS.map(({ id: value, name }) => (
                  <SelectItem key={value} value={value}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="flex items-baseline gap-3 tabular-nums">
              <span className="w-18 text-sm text-muted-foreground">{writeHour(hour)}</span>
              <span className="font-heading text-2xl font-semibold">{water.toFixed(1)} m</span>
              <span className="w-12 text-sm text-muted-foreground">{rising(harbour, hour) ? "rising" : "falling"}</span>
            </p>
          </div>
        </div>
        <TideCurve harbour={harbour} hour={hour} onHourChange={setHour} turns={turns(harbour)} />
        <FooterLinks />
      </div>
      <Waterline level={water / 5.6} />
    </footer>
  )
}
