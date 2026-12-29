"use client"

import * as React from "react"

import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { Caller } from "./caller"
import { Keypad } from "./keypad"

const LONGEST = 10
const times = [
  { id: "now", label: "Now", asks: "He rings within four minutes.", done: "He is dialling. Pick up 0161 496 0117." },
  { id: "hour", label: "In an hour", asks: "He rings in an hour, from the van.", done: "In an hour, then. It will be 0161 496 0117." },
  { id: "evening", label: "Tonight at 7", asks: "He rings at seven, after his last job.", done: "Seven tonight. It will be 0161 496 0117." },
]

/** 7700 900123 is easier to check than 7700900123. */
const spaced = (digits: string) => [digits.slice(0, 4), digits.slice(4)].filter(Boolean).join(" ")

/** One question, answered with a thumb: which number should we ring? */
export function CtaKeypadCall() {
  const [digits, setDigits] = React.useState("")
  const [when, setWhen] = React.useState("now")
  const [pressed, setPressed] = React.useState("")
  const [asked, setAsked] = React.useState(false)
  const [error, setError] = React.useState("")
  const time = times.find((entry) => entry.id === when) ?? times[0]
  const ready = digits.length === LONGEST

  const change = (next: string) => {
    setDigits(next.replace(/\D/g, "").replace(/^0/, "").slice(0, LONGEST))
    setAsked(false)
    setError("")
  }

  return (
    <section aria-labelledby="keypad-title" className="w-full border-y bg-background text-foreground">
      <form
        noValidate
        className="grid lg:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault()
          if (ready) setAsked(true)
          else setError(digits ? `${LONGEST - digits.length} more to go.` : "Press your number first.")
        }}
      >
        <div className="flex flex-col gap-12 px-4 py-14 sm:px-8 lg:min-h-[42rem] lg:justify-between lg:py-20 lg:pr-14 lg:pl-[max(2rem,calc(50vw-38rem))]">
          <div>
            <h2 id="keypad-title" className="max-w-lg font-heading text-5xl leading-[0.98] font-semibold tracking-[-0.04em] text-balance sm:text-6xl">
              Cold house? Bram rings you
            </h2>
            <p className="mt-5 max-w-md text-pretty text-muted-foreground sm:text-lg">
              Seven boilers out of ten start again while he is still on the phone. That call is free.
            </p>
          </div>

          <div>
            <label htmlFor="keypad-number" className="text-sm text-muted-foreground">
              Your number
            </label>
            <div className="mt-1 flex items-baseline gap-3 border-b-2 border-foreground pb-2 font-heading text-[1.75rem] font-semibold tracking-tight tabular-nums has-focus-visible:border-brand sm:text-5xl">
              <span className="text-muted-foreground">+44</span>
              <input
                id="keypad-number"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="7700 900123"
                value={spaced(digits)}
                aria-invalid={error ? true : undefined}
                aria-describedby="keypad-note"
                onChange={(event) => change(event.target.value)}
                onKeyDown={(event) => setPressed(event.key === "Backspace" ? "back" : /^\d$/.test(event.key) ? event.key : "")}
                onKeyUp={() => setPressed("")}
                onBlur={() => setPressed("")}
                className="w-full min-w-0 bg-transparent outline-none placeholder:text-muted-foreground/40"
              />
            </div>
            <p id="keypad-note" aria-live="polite" className="mt-2 min-h-5 text-sm text-destructive">
              {error}
            </p>
            <SegmentedControl
              fullWidth
              size="lg"
              aria-label="When should he ring?"
              className="mt-3"
              value={when}
              onValueChange={(value) => {
                setWhen(String(value))
                setAsked(false)
              }}
            >
              {times.map((entry) => (
                <SegmentedControlItem key={entry.id} value={entry.id}>
                  {entry.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>

          <Caller ringing={asked} line={asked ? time.done : time.asks} />
        </div>
        <div className="border-t lg:border-t-0 lg:border-l">
          <Keypad pressed={pressed} ready={ready && !asked} empty={!digits} onDigit={(digit) => change(digits + digit)} onBack={() => change(digits.slice(0, -1))} />
        </div>
      </form>
    </section>
  )
}
