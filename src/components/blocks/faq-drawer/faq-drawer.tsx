"use client"

import * as React from "react"
import { ArrowRightIcon } from "lucide-react"

import { samplePhoto } from "@/lib/sample-photos"

import { facts } from "./data"
import { QuestionDrawer } from "./question-drawer"

/** The facts of an offer, each with the question it raises. Questions open in a drawer, so nobody loses their place. */
export function FaqDrawer() {
  const [open, setOpen] = React.useState(false)
  const [at, setAt] = React.useState(0)

  return (
    <section aria-labelledby="drawer-title" className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:px-8 xl:gap-x-16">
        <figure className="relative lg:min-h-full">
          {/* Sample photo. Put your own in its place. */}
          <img src={samplePhoto("living-room")} alt="A bright living room with tall black windows, two white sofas and a round glass table" className="aspect-[4/3] w-full object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full" />
        </figure>
        <div className="min-w-0">
          <h2 id="drawer-title" className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Canal Street 14, third floor
          </h2>
          <p className="mt-3 max-w-lg text-base text-pretty text-muted-foreground">
            Two rooms, 58 square metres, free from 1 March. These are the terms, and next to each one what people ask about it.
          </p>
          <dl className="mt-8 border-t sm:mt-10">
            {facts.map((fact, index) => (
              <div key={fact.id} className="group relative grid gap-x-6 gap-y-1 border-b py-4 transition-colors hover:bg-muted/60 sm:grid-cols-[7rem_minmax(0,1fr)] sm:py-5">
                <dt className="text-sm/7 text-muted-foreground">{fact.label}</dt>
                <dd className="min-w-0">
                  <span className="block font-heading text-xl/7 font-semibold tracking-tight tabular-nums sm:text-2xl/7">{fact.value}</span>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => {
                      setAt(index)
                      setOpen(true)
                    }}
                    className="mt-1 flex min-h-8 w-full cursor-pointer items-center justify-between gap-3 text-left text-[0.9375rem] text-muted-foreground outline-none transition-colors group-hover:text-foreground after:absolute after:inset-0 focus-visible:text-foreground focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                  >
                    {fact.question}
                    <ArrowRightIcon aria-hidden className="mr-1 size-4 shrink-0 text-brand transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                  </button>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <QuestionDrawer open={open} onOpenChange={setOpen} at={at} onMove={setAt} />
    </section>
  )
}
