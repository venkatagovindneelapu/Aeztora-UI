"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { SearchInput } from "@/components/ui/search-input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { AskForm } from "./ask-form"
import { questions, times } from "./data"

export function CourseQuestions() {
  const [when, setWhen] = React.useState("all")
  const [query, setQuery] = React.useState("")
  const [mine, setMine] = React.useState<string[]>([])

  const word = query.trim().toLowerCase()
  const shown = questions.filter((item) => (when === "all" || item.when === when) && `${item.ask} ${item.answer}`.toLowerCase().includes(word))

  return (
    <section aria-labelledby="course-questions-title" className="w-full bg-background text-foreground">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-10 px-4 py-16 sm:px-6 lg:grid-cols-[22rem_minmax(0,1fr)] lg:px-8 lg:py-24">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 id="course-questions-title" className="font-heading text-4xl leading-[1.02] font-medium tracking-[-0.03em] text-balance sm:text-5xl">
            Asked before, answered by Eamon
          </h2>
          <div className="mt-8">
            <AskForm onAsk={(text) => setMine([text, ...mine])} />
          </div>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3 border-b pb-4">
            <SegmentedControl aria-label="When people ask" size="lg" value={when} onValueChange={(value) => setWhen(value as string)}>
              {times.map((time) => (
                <SegmentedControlItem key={time.id} value={time.id}>
                  {time.name}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <SearchInput size="lg" value={query} onValueChange={setQuery} placeholder="Search the answers" aria-label="Search the answers" className="w-full sm:ml-auto sm:w-56" />
          </div>
          <p role="status" className="sr-only">
            {shown.length} answers
          </p>

          <div className="divide-y">
            {mine.map((text) => (
              <article key={text} className="grid animate-in gap-x-8 gap-y-2 py-6 duration-300 fade-in-0 motion-safe:slide-in-from-top-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <h3 className="font-heading text-xl leading-snug font-medium break-words">{text}</h3>
                <p className="text-muted-foreground">
                  <Badge variant="brand" dot>
                    Sent
                  </Badge>{" "}
                  You get an email when Eamon has written back.
                </p>
              </article>
            ))}
            {shown.map((item) => (
              <article key={item.id} className="grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <div>
                  <h3 className="font-heading text-xl leading-snug font-medium text-balance">{item.ask}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.by}</p>
                </div>
                <p className="leading-relaxed text-pretty">{item.answer}</p>
              </article>
            ))}
          </div>
          {shown.length === 0 ? <p className="py-10 text-pretty text-muted-foreground">Nobody has asked that yet. Be the first, with the form next to this.</p> : null}
        </div>
      </div>
    </section>
  )
}
