"use client"

import * as React from "react"
import { ArrowRightIcon, CheckIcon, CornerDownLeftIcon, LoaderIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { DotField } from "@/components/ui/dot-field"

import { AddressField } from "./address-field"
import { check, DOMAIN, nearby } from "./address"
import { LinkCard } from "./link-card"

/** A closing section that is one large field. People leave with an address, not with a form. */
export function CtaClaimAddress() {
  const [name, setName] = React.useState("mirabakes")
  const [checked, setChecked] = React.useState("mirabakes")
  const [claimed, setClaimed] = React.useState("")
  const timer = React.useRef(0)

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const change = (next: string) => {
    setName(next)
    setClaimed("")
    window.clearTimeout(timer.current)
    // Wait until people stop typing. This is the place to ask your server.
    timer.current = window.setTimeout(() => setChecked(next), 350)
  }

  const busy = checked !== name
  const verdict = check(name)
  const free = !busy && verdict.state === "free"
  const mine = claimed !== "" && claimed === name

  return (
    <section aria-labelledby="claim-title" className="relative w-full overflow-hidden bg-background text-foreground">
      <DotField react="light" base={0.12} wave={0.35} gap={22} />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <h2 id="claim-title" className="max-w-xl font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          One address for your bookings, your prices and the way to your door
        </h2>

        <form
          className="mt-12 sm:mt-20"
          onSubmit={(event) => {
            event.preventDefault()
            if (free) setClaimed(name)
          }}
        >
          <AddressField name={name} verdict={verdict} busy={busy} onName={change} />

          <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_28rem] lg:gap-16">
            <div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
                <Button type="submit" size="lg" disabled={!free || mine} className="h-11 px-5 text-base">
                  {mine ? "It is yours" : "Take this address"}
                  {mine ? <CheckIcon /> : <ArrowRightIcon />}
                </Button>
                <p id="claim-verdict" aria-live="polite" className="flex items-center gap-2 text-sm">
                  {busy ? (
                    <LoaderIcon aria-hidden className="size-4 animate-spin text-muted-foreground motion-reduce:animate-none" />
                  ) : verdict.state === "free" ? (
                    <CheckIcon aria-hidden className="size-4 text-success" />
                  ) : verdict.state === "empty" ? (
                    <CornerDownLeftIcon aria-hidden className="size-4 text-muted-foreground" />
                  ) : (
                    <XIcon aria-hidden className="size-4 text-destructive" />
                  )}
                  {mine ? "Kept for you for 24 hours. Check your inbox." : busy ? "Looking" : verdict.text}
                </p>
              </div>

              <h3 className="mt-10 text-sm text-muted-foreground">
                {verdict.state === "taken" ? "These are close and free" : "Also free"}
              </h3>
              <ul className="mt-2 border-t">
                {nearby(name).map((entry) => (
                  <li key={entry} className="border-b">
                    <button
                      type="button"
                      onClick={() => {
                        window.clearTimeout(timer.current)
                        setName(entry)
                        setChecked(entry)
                        setClaimed("")
                      }}
                      className="group flex w-full items-center gap-3 py-3 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <span className="min-w-0 flex-1 truncate font-medium">
                        {entry}
                        <span className="text-muted-foreground">{DOMAIN}</span>
                      </span>
                      <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">Use this one</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <LinkCard name={name} />
          </div>
        </form>
      </div>
    </section>
  )
}
