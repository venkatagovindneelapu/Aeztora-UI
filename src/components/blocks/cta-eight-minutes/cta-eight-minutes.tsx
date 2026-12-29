"use client"

import * as React from "react"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { NumberTicker } from "@/components/ui/number-ticker"
import { cn } from "@/lib/utils"

import { LONGEST, papers } from "./papers"
import { Ruler } from "./ruler"

/** The last look before signing up: what do I need, and how long will it take? */
export function CtaEightMinutes() {
  const [have, setHave] = React.useState(["id", "phone"])
  const minutes = papers.reduce((sum, paper) => sum - (have.includes(paper.id) ? paper.minutes : 0), LONGEST)
  const missing = papers.filter((paper) => !have.includes(paper.id))

  return (
    <section aria-labelledby="minutes-title" className="w-full bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_30rem] lg:items-end">
          <div>
            <h2 id="minutes-title" className="max-w-md text-lg text-pretty text-muted-foreground sm:text-xl">
              A business account at Linden Bank, opened from your kitchen table, takes you
            </h2>
            <p aria-live="polite" className="mt-6 flex flex-wrap items-baseline gap-x-[0.12em] font-heading leading-[0.8] font-semibold tracking-[-0.06em]">
              <NumberTicker value={minutes} className="text-[9rem] leading-[0.95] sm:text-[17rem]" />
              <span className="text-5xl tracking-[-0.04em] sm:text-7xl">min</span>
            </p>
          </div>

          <fieldset>
            <legend className="mb-3 font-medium">What is already on the table?</legend>
            <ul className="border-t">
              {papers.map((paper) => {
                const on = have.includes(paper.id)
                return (
                  <li key={paper.id} className="border-b">
                    <label className="grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-4 py-3.5">
                      <Checkbox checked={on} onCheckedChange={(next) => setHave((old) => (next ? [...old, paper.id] : old.filter((id) => id !== paper.id)))} />
                      <span>
                        <span className="block text-lg font-medium">{paper.name}</span>
                        <span className="block text-sm text-muted-foreground">{paper.help}</span>
                      </span>
                      <span className={cn("text-sm tabular-nums", on ? "text-success" : "text-muted-foreground")}>{on ? "ready" : `${paper.minutes} min to find`}</span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </fieldset>
        </div>

        <div className="mt-12">
          <Ruler have={have} />
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <p className="max-w-lg text-pretty text-muted-foreground">
            {missing.length
              ? "You can stop halfway and go looking. We keep what you have typed for thirty days."
              : "Everything is there. Three questions, one picture, and you have an account number."}
          </p>
          <Button size="lg" nativeButton={false} render={<a href="#open" />} className="h-12 px-6 text-base max-sm:w-full">
            Open the account
            <ArrowRightIcon />
          </Button>
        </div>
      </div>
    </section>
  )
}
