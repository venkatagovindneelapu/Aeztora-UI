"use client"

import * as React from "react"
import { PrinterIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { facts, intro, jobs, lengths, type Level, wordsAt } from "./data"
import { Unfold } from "./unfold"

export function PortfolioCvLength() {
  const [level, setLevel] = React.useState<Level>(2)
  const show = (item: { level: Level }) => ({ open: item.level <= level, fresh: item.level === level && level > 1 })

  return (
    <section aria-labelledby="portfolio-cv-length-title" className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b pb-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="font-medium" id="portfolio-cv-length-ask">
              How long do you have?
            </p>
            <SegmentedControl size="lg" variant="ink" aria-labelledby="portfolio-cv-length-ask" value={String(level)} onValueChange={(value) => setLevel(Number(value) as Level)}>
              {lengths.map((item) => (
                <SegmentedControlItem key={item.level} value={String(item.level)}>
                  {item.name}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span aria-live="polite">
              <NumberTicker value={wordsAt(level)} className="font-medium text-foreground" /> words
            </span>
            <Button variant="outline" size="lg" onClick={() => window.print()}>
              <PrinterIcon data-icon="inline-start" />
              Print this length
            </Button>
          </div>
        </div>

        <header className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-[1fr_9rem]">
          <div className="-ml-3">
            <h2 id="portfolio-cv-length-title" className="pl-3 font-heading text-5xl leading-none font-semibold tracking-[-0.045em] text-balance sm:text-8xl">
              Rafael Sorrel
            </h2>
            <div className="mt-5 max-w-2xl">
              {intro.map((line) => (
                <Unfold key={line.text} {...show(line)}>
                  <p className={cn("text-pretty", line.level === 1 ? "font-heading text-2xl font-semibold tracking-tight sm:text-3xl" : "pt-3 text-lg text-muted-foreground")}>{line.text}</p>
                </Unfold>
              ))}
            </div>
          </div>
          {/* Sample portrait. Put your own in its place. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={facePhoto("Rafael")} alt="Portrait of Rafael Sorrel" className="size-28 object-cover sm:size-36" />
        </header>

        <div className="mt-12 grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_17rem]">
          <div className="border-t">
            <ol className="-ml-3">
            {jobs.map((job) => (
              <li key={job.role}>
                <Unfold {...show(job)}>
                  <div className="grid gap-x-8 gap-y-1 border-b py-5 sm:grid-cols-[8rem_1fr]">
                    <p className="text-sm text-muted-foreground tabular-nums sm:pt-1">{job.years}</p>
                    <div className="-ml-3">
                      <h3 className="pl-3 font-heading text-xl font-semibold tracking-tight">{job.role}</h3>
                      <p className="pl-3 text-muted-foreground">{job.place}</p>
                      {job.lines.map((line) => (
                        <Unfold key={line.text} {...show(line)} fresh={line.level === level && job.level !== level && level > 1}>
                          <p className="pt-2.5 text-pretty">{line.text}</p>
                        </Unfold>
                      ))}
                    </div>
                  </div>
                </Unfold>
              </li>
            ))}
            </ol>
          </div>
          <div className="border-t lg:self-start">
            <dl className="-ml-3">
            {facts.map((fact) => (
              <Unfold key={fact.name} {...show(fact)}>
                <div className="border-b py-4">
                  <dt className="text-sm text-muted-foreground">{fact.name}</dt>
                  <dd className="-ml-3">
                    {fact.lines.map((line) => (
                      <Unfold key={line.text} {...show(line)} fresh={line.level === level && fact.level !== level && level > 1}>
                        <p className="pt-1 font-medium text-pretty">{line.text}</p>
                      </Unfold>
                    ))}
                  </dd>
                </div>
              </Unfold>
            ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
