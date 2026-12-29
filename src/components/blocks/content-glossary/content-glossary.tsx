"use client"

import * as React from "react"
import { SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

import { alphabet, terms } from "./data"
import { Entry } from "./entry"

export function ContentGlossary() {
  const [search, setSearch] = React.useState("")
  const [current, setCurrent] = React.useState("A")
  const wanted = search.trim().toLowerCase()
  const found = terms.filter((term) => `${term.word} ${term.text}`.toLowerCase().includes(wanted))
  const letters = alphabet.filter((letter) => found.some((term) => term.word.startsWith(letter)))
  const shown = letters.join("")

  React.useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id.slice(-1))),
      { rootMargin: "-20% 0px -70% 0px" }
    )
    ;[...shown].forEach((letter) => {
      const group = document.getElementById(`glossary-letter-${letter}`)
      if (group) watcher.observe(group)
    })
    return () => watcher.disconnect()
  }, [shown])

  return (
    <section
      aria-labelledby="content-glossary-title"
      className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-end gap-x-12 gap-y-6 md:grid-cols-[minmax(0,1fr)_20rem]">
          <h2
            id="content-glossary-title"
            className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
          >
            Words you hear in a harbour
          </h2>
          <div>
            <InputGroup className="h-10">
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput
                type="search"
                aria-label="Search the words"
                placeholder="Search 21 words"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </InputGroup>
            <p aria-live="polite" className="sr-only">
              {found.length} words found
            </p>
          </div>
        </div>

        <div className="mt-10 sm:mt-14 lg:grid lg:grid-cols-[3rem_minmax(0,1fr)] lg:gap-x-14">
          <nav
            aria-label="Letters"
            className="sticky top-0 z-10 -mx-4 border-y bg-background px-2 sm:mx-0 sm:px-0 lg:top-6 lg:self-start lg:border-y-0"
          >
            <ul className="flex overflow-x-auto [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:border-l">
              {alphabet.map((letter) => {
                const has = letters.includes(letter)
                const on = has && letter === current
                return (
                  <li key={letter} className="shrink-0 grow">
                    {has ? (
                      <a
                        href={`#glossary-letter-${letter}`}
                        aria-current={on ? "true" : undefined}
                        className={cn(
                          "grid h-10 min-w-8 place-items-center text-sm font-medium transition-[color,background-color,scale] duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none lg:h-7",
                          on ? "bg-foreground text-background lg:scale-120" : "hover:bg-muted"
                        )}
                      >
                        {letter}
                      </a>
                    ) : (
                      <span aria-hidden className="grid h-10 min-w-5 place-items-center text-sm text-muted-foreground/50 lg:h-7">
                        {letter}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="min-h-96">
            {letters.map((letter) => (
              <div
                key={letter}
                id={`glossary-letter-${letter}`}
                className="grid scroll-mt-16 gap-x-10 border-b py-6 max-lg:pt-8 sm:grid-cols-[7rem_minmax(0,1fr)] sm:py-8 lg:first:pt-0"
              >
                <h3 className="text-7xl leading-[0.8] font-semibold tracking-[-0.05em] sm:sticky sm:top-20 sm:self-start sm:pt-5 sm:text-8xl lg:top-10">
                  {letter}
                </h3>
                <dl>
                  {found
                    .filter((term) => term.word.startsWith(letter))
                    .map((term) => (
                      <Entry key={term.id} term={term} />
                    ))}
                </dl>
              </div>
            ))}
            {found.length === 0 ? (
              <div className="py-16">
                <p className="text-xl font-medium">No word like that on this quay.</p>
                <p className="mt-1 text-muted-foreground">Try a shorter one, or look through all of them.</p>
                <Button variant="outline" className="mt-5" onClick={() => setSearch("")}>
                  Show all words
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
