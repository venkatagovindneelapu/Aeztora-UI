"use client"

import * as React from "react"

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"

import { letters, type Letter } from "./data"
import { LetterCard } from "./letter-card"
import { WriteLetter } from "./write-letter"

/** Letters run down two print columns. The writing desk stands beside them. */
export function LettersPage() {
  const [sort, setSort] = React.useState("agree")
  const [agreed, setAgreed] = React.useState<string[]>([])
  const [yours, setYours] = React.useState<Letter[]>([])
  const sorted = letters.toSorted((a, b) =>
    sort === "agree" ? b.agree - a.agree : a.age - b.age
  )

  return (
    <section className="w-full bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-t-3 border-foreground pt-5 pb-5">
          <h2 className="font-heading text-5xl leading-none font-semibold tracking-[-0.03em] sm:text-6xl">
            Letters
          </h2>
          <SegmentedControl
            aria-label="Order"
            value={sort}
            onValueChange={(value) => setSort(String(value))}
          >
            <SegmentedControlItem value="agree">Most agreed</SegmentedControlItem>
            <SegmentedControlItem value="new">Newest</SegmentedControlItem>
          </SegmentedControl>
        </div>

        <div className="grid gap-x-8 gap-y-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="lg:border-r lg:pr-8">
            <p role="status" className="sr-only">
              {yours.length > 0 ? "Your letter was sent to the editor." : ""}
            </p>
            <ul className="gap-8 border-t [column-rule:1px_solid_var(--border)] md:columns-2">
              {[...yours, ...sorted].map((letter) => (
                <LetterCard
                  key={letter.id}
                  letter={letter}
                  agreed={agreed.includes(letter.id)}
                  onAgree={() =>
                    setAgreed((now) =>
                      now.includes(letter.id)
                        ? now.filter((id) => id !== letter.id)
                        : [...now, letter.id]
                    )
                  }
                />
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-2xl leading-7 font-semibold tracking-tight">
              Write to us
            </h3>
            <p className="mt-1.5 mb-5 text-sm leading-6 text-pretty text-muted-foreground">
              Eighty words, a name, and no swearing. The best ones are in
              Thursday&apos;s paper.
            </p>
            <WriteLetter onSend={(letter) => setYours((now) => [letter, ...now])} />
          </div>
        </div>
      </div>
    </section>
  )
}
