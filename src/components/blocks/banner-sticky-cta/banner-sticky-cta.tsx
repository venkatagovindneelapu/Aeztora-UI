"use client"

import * as React from "react"

import { Tray, TrayFooter, TraySheet } from "@/components/ui/tray"

import { Hold } from "./hold"
import { Ground, Profile } from "./profile"
import { StickyBar } from "./sticky-bar"
import { climb, days, metres, PRICE, starts, totalKm } from "./trip"
import { useBetween, useCurrent } from "./use-reader"

/** A walking holiday, day by day. Scroll past the first button and the bar brings it along. */
export function BannerStickyCta() {
  const [start, setStart] = React.useState(starts[0])
  const [held, setHeld] = React.useState(false)
  const [closed, setClosed] = React.useState(false)
  const first = React.useRef<HTMLDivElement>(null)
  const last = React.useRef<HTMLDivElement>(null)
  const list = React.useRef<HTMLOListElement>(null)
  const between = useBetween(first, last)
  const day = useCurrent(list)
  const hold = { start, onStart: setStart, held, onHeld: setHeld }

  const goTo = (index: number) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    list.current?.children[index]?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" })
  }

  return (
    <article className="w-full bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-20">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
          <div>
            <h1 className="text-5xl leading-[0.96] font-semibold tracking-[-0.045em] text-balance sm:text-7xl">
              Seven days over Val Serrata
            </h1>
            <p className="mt-5 max-w-lg text-pretty text-muted-foreground sm:text-lg">
              {totalKm.toFixed(1)} kilometres from village to station, one pass at a time. Your bag goes ahead by mule. You
              carry lunch.
            </p>
          </div>
          <Tray ref={first} className="shadow-floating">
            <TraySheet className="p-4">
              <p className="flex items-baseline justify-between gap-4">
                <span className="text-3xl font-semibold tracking-tight tabular-nums">${PRICE.toLocaleString("en-US")}</span>
                <span className="text-muted-foreground">Huts, meals and the mule</span>
              </p>
              <Hold {...hold} className="mt-4" />
            </TraySheet>
            <TrayFooter role="status" className="tabular-nums">
              {held ? `${start.name} is yours for 48 hours. Press again to let it go.` : `${start.places} of 12 places left on ${start.name}`}
            </TrayFooter>
          </Tray>
        </div>
        <div className="mt-10 sm:mt-14">
          <Profile onDay={goTo} />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-20">
        <ol ref={list} className="border-t">
          {days.map((item, i) => {
            const { up, down } = climb(item)
            return (
              <li key={item.to} className="grid gap-x-10 gap-y-4 border-b py-8 sm:grid-cols-[5rem_minmax(0,1fr)] sm:py-10 lg:grid-cols-[8rem_minmax(0,1fr)_20rem]">
                <p className="text-6xl leading-none font-semibold tracking-[-0.05em] tabular-nums sm:text-7xl">{i + 1}</p>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight">
                    {item.from} to {item.to}
                  </h2>
                  <p className="mt-2 max-w-md text-pretty text-muted-foreground">{item.text}</p>
                </div>
                <div className="max-lg:sm:col-start-2">
                  <Ground alone day={item} className="h-14 w-full text-foreground/70" />
                  <dl className="grid grid-cols-4 border-t pt-2.5 text-sm tabular-nums">
                    {[
                      ["Far", `${item.km} km`],
                      ["Up", metres(up)],
                      ["Down", metres(down)],
                      ["Walking", item.hours],
                    ].map(([term, value]) => (
                      <div key={term}>
                        <dt className="text-xs text-muted-foreground">{term}</dt>
                        <dd className="font-medium">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            )
          })}
        </ol>

        <div ref={last} className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 py-14 sm:py-20">
          <h2 className="max-w-xl text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
            <span className="block">Boots on by June.</span> We will book the mule.
          </h2>
          <Hold {...hold} className="max-sm:w-full" />
        </div>
      </div>

      <StickyBar {...hold} show={between && !closed} day={day} onClose={() => setClosed(true)} />
    </article>
  )
}
