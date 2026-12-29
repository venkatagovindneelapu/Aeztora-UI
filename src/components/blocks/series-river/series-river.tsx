"use client"

import * as React from "react"

import { length, parts } from "./data"
import { PartCard } from "./part-card"
import { River } from "./river"

const out = parts.filter((part) => !part.out).length

export function SeriesRiver() {
  // The series is read in order, so one number is enough: how many parts from the source.
  const [read, setRead] = React.useState(2)
  const [told, setTold] = React.useState<number[]>([])
  const left = parts.slice(read, out).reduce((sum, part) => sum + part.minutes, 0)
  const next = parts[read]

  return (
    <section aria-labelledby="series-river-title" className="w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-sm text-muted-foreground">A series in seven parts by Joke Verhulst</p>
          <h2 id="series-river-title" className="mt-4 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Down the Ansel on foot
          </h2>
          <p aria-live="polite" className="mt-5 text-balance text-muted-foreground">
            {read === 0
              ? `${length} kilometres from the source to the sea. You are at the source.`
              : read < out
                ? `You have walked ${parts[read - 1].km} of ${length} kilometres. Next is ${next.place}. ${left} minutes of reading are waiting.`
                : `You have caught up at kilometre ${parts[read - 1].km}. The next part comes out on ${next?.out}.`}
          </p>
        </header>

        <div className="relative mt-10 sm:mt-6">
          <River count={parts.length} out={out} read={read} lead={1} rows={parts.length + 1} swing={26} from={1.5} to={40} className="absolute inset-y-0 left-1/2 hidden w-[24%] -translate-x-1/2 sm:block" />
          <River count={parts.length} out={out} read={read} lead={0.5} rows={parts.length} swing={18} from={4} to={56} className="absolute inset-y-0 left-0 w-[20%] sm:hidden" />
          <ol className="grid auto-rows-fr pl-[26%] sm:auto-rows-[14rem] sm:grid-cols-[38%_38%] sm:justify-between sm:pl-0">
            {parts.map((part, index) => {
              const right = index % 2 === 1
              return (
                <li key={part.place} style={{ "--row": `${index + 1} / span 2` } as React.CSSProperties} className={`grid content-center py-5 sm:row-(--row) sm:py-0 ${right ? "sm:col-start-2" : "sm:col-start-1"}`}>
                  <PartCard
                    part={part}
                    number={index + 1}
                    right={right}
                    read={index < read}
                    told={told.includes(index)}
                    onRead={() => setRead(index < read ? index : index + 1)}
                    onTell={() => setTold(told.includes(index) ? told.filter((item) => item !== index) : [...told, index])}
                  />
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
