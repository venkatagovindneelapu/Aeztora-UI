"use client"

import * as React from "react"

import { NumberTicker } from "@/components/ui/number-ticker"

import { PledgeForm } from "./pledge-form"
import { WindowYear } from "./window-year"
import { DAYS, type Gift, given } from "./year"

const FIRST = Array.from({ length: DAYS }, (_, day) => day).find((day) => day > 120 && !given[day]) ?? 0

export function HeroPledgeNight() {
  const [gifts, setGifts] = React.useState(given)
  const [mine, setMine] = React.useState<number[]>([])
  const [chosen, setChosen] = React.useState(FIRST)
  const [looked, setLooked] = React.useState<number | null>(null)
  const lit = Object.keys(gifts).length
  // Pointing at a lit window reads its note, but never takes away the form somebody is filling in.
  const day = looked !== null && gifts[looked] && gifts[chosen] ? looked : chosen

  const light = (gift: Gift) => {
    setGifts((all) => ({ ...all, [chosen]: gift }))
    setMine((all) => [...all, chosen])
  }

  return (
    <section className="w-full overflow-hidden px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-360">
        <div className="grid items-end gap-x-12 gap-y-6 pb-8 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <h1 className="font-heading text-6xl leading-[0.9] font-semibold tracking-[-0.045em] text-balance sm:text-8xl xl:text-9xl">
            Someone is awake with you
          </h1>
          <div>
            <p className="text-5xl leading-none font-semibold tracking-tight tabular-nums sm:text-6xl">
              <NumberTicker value={lit} />
              <span className="text-muted-foreground"> / {DAYS}</span>
            </p>
            <p className="mt-3 text-pretty text-muted-foreground">
              Night Porch answers the phone from ten to six for anyone who cannot sleep. €38 keeps it open for one night. The dark windows have nobody yet.
            </p>
          </div>
        </div>

        <WindowYear gifts={gifts} chosen={chosen} mine={mine} onChoose={setChosen} onLook={setLooked} />

        <div className="mt-6 border-t pt-6">
          <PledgeForm key={gifts[day] ? "lit" : day} day={day} gift={gifts[day]} mine={mine.includes(day)} onLight={light} />
        </div>
      </div>
    </section>
  )
}
