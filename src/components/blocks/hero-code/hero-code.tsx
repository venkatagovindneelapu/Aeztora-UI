import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Frame } from "@/components/ui/frame"

import { CodeSample } from "./code-sample"
import { facts } from "./data"
import { QuickStart } from "./quick-start"
import { RunLog } from "./run-log"

/** One ruled sheet. Every part of the page is a cell of it, so the lines do the grouping and nothing needs a card. */
export function HeroCode() {
  return (
    <section className="w-full bg-background px-4 py-10 text-foreground sm:px-6 sm:py-16 lg:px-8">
      <Frame className="mx-auto grid max-w-6xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="flex flex-col justify-center px-5 py-12 sm:px-10 sm:py-16 lg:border-r">
          <h1 className="max-w-xl text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
            Background jobs on the Postgres you already have
          </h1>
          <p className="mt-5 max-w-lg text-balance text-muted-foreground sm:text-lg">
            Quern is a job queue in two tables. No broker to run, no second
            database to back up, and nothing lost when a deploy goes wrong.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Button size="lg" className="px-4">
              Read the guide
            </Button>
            <Button size="lg" variant="ghost" className="px-3">
              See the source
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
        </div>
        <QuickStart />
        <CodeSample />
        <RunLog />
        <dl className="grid text-sm sm:grid-cols-3 lg:col-span-2">
          {facts.map(([term, detail]) => (
            <div
              key={term}
              className="grid gap-0.5 border-t px-5 py-4 sm:not-first:border-l sm:first:pl-10"
            >
              <dt className="text-muted-foreground">{term}</dt>
              <dd className="font-medium text-pretty">{detail}</dd>
            </div>
          ))}
        </dl>
      </Frame>
    </section>
  )
}
