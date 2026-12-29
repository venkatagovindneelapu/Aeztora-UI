"use client"

import * as React from "react"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import { SearchInput } from "@/components/ui/search-input"

import { searchTopics, topics } from "./data"
import { Highlight } from "./highlight"

const total = topics.reduce((sum, topic) => sum + topic.entries.length, 0)

export function FaqColumns() {
  const [query, setQuery] = React.useState("")
  const found = searchTopics(query)
  const count = found.reduce((sum, topic) => sum + topic.entries.length, 0)
  const searching = query.trim().length > 0

  return (
    <section
      aria-labelledby="answers-title"
      className="w-full bg-background text-foreground"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-end gap-x-12 gap-y-6 md:grid-cols-[1fr_20rem]">
          <div>
            <h2
              id="answers-title"
              className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              Answers about signing online
            </h2>
            <p className="mt-3 max-w-xl text-base text-pretty text-muted-foreground">
              Written by the four people who read every support email at
              Countersign.
            </p>
          </div>
          <div>
            <SearchInput
              size="lg"
              shortcut="/"
              placeholder="Search the answers"
              value={query}
              onValueChange={setQuery}
            />
            <p
              role="status"
              className="mt-2 text-sm text-muted-foreground tabular-nums"
            >
              {!searching
                ? `${total} answers`
                : count === 1
                  ? "1 answer matches"
                  : `${count} answers match`}
            </p>
          </div>
        </div>

        <div className="mt-8 md:mt-12">
          {found.map((topic) => (
            <section
              key={topic.id}
              aria-labelledby={`topic-${topic.id}`}
              className="grid gap-x-12 gap-y-6 border-t py-8 md:py-10 lg:grid-cols-[13rem_1fr]"
            >
              <h3
                id={`topic-${topic.id}`}
                className="text-lg leading-6 font-semibold tracking-tight"
              >
                {topic.name}
              </h3>
              <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
                {topic.entries.map((entry) => (
                  <div key={entry.question}>
                    <dt className="font-medium text-pretty">
                      <Highlight text={entry.question} query={query} />
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-pretty text-muted-foreground">
                      <Highlight text={entry.answer} query={query} />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}

          {found.length === 0 ? (
            <Empty variant="outline" className="py-14">
              <EmptyHeader>
                <EmptyTitle className="text-base break-words">
                  {`Nothing here about "${query.trim()}"`}
                </EmptyTitle>
                <EmptyDescription>
                  Try one word instead of a sentence, or ask us. We answer
                  within a working day and add the answer to this page.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent className="flex-row justify-center">
                <Button variant="outline" onClick={() => setQuery("")}>
                  Show every answer
                </Button>
                <a
                  href="mailto:help@countersign.example"
                  className={buttonVariants()}
                >
                  Ask us
                </a>
              </EmptyContent>
            </Empty>
          ) : null}
        </div>
      </div>
    </section>
  )
}
