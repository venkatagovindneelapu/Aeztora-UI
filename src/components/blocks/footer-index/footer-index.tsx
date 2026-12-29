"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/ui/search-input"

import { entries, pages } from "./data"

const letters = [...new Set(entries.map((entry) => entry.term[0]))].map((letter) => ({ letter, items: entries.filter((entry) => entry.term[0] === letter) }))
const link = "underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:text-foreground focus-visible:underline"

export function FooterIndex() {
  const [query, setQuery] = React.useState("")
  const [whole, setWhole] = React.useState(false)
  const word = query.trim().toLowerCase()
  const fits = (entry: (typeof entries)[number]) => `${entry.term} ${entry.course}`.toLowerCase().includes(word)
  const found = entries.filter(fits).length

  return (
    <footer className="w-full border-t bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2 className="font-heading text-4xl font-medium tracking-[-0.03em]">Index</h2>
            <p className="mt-2 text-muted-foreground">Look up a thing. The number is the lesson that teaches it.</p>
          </div>
          <div className="w-full sm:w-72">
            <SearchInput size="lg" value={query} onValueChange={setQuery} placeholder="Look something up" aria-label="Look something up in the index" />
            <p role="status" className="mt-2 h-4 text-xs text-muted-foreground">
              {word ? (found ? `${found} in the index` : "Not in the index. Write to us and we will tell you where to learn it.") : ""}
            </p>
          </div>
        </div>

        <div className="mt-8 gap-x-10 border-t pt-8 sm:columns-2 lg:columns-4">
          {letters.map(({ letter, items }, i) => (
            <section key={letter} aria-label={letter} className={`mb-5 break-inside-avoid ${i > 3 && !whole && !word ? "max-sm:hidden" : ""}`}>
              <h3 aria-hidden className="font-heading text-lg leading-none font-semibold text-brand">
                {letter}
              </h3>
              <ul className="mt-1.5">
                {items.map((entry) => {
                  const on = !word || fits(entry)
                  return (
                    <li key={entry.term}>
                      <a
                        href="#course"
                        className={`group block rounded-sm py-1 text-sm outline-none transition-opacity duration-200 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none ${on ? "" : "opacity-25"}`}
                      >
                        <span className="flex items-end gap-1.5">
                          <span className={`min-w-0 underline-offset-3 group-hover:underline ${word && on ? "font-medium text-brand" : ""}`}>{entry.term}</span>
                          <span aria-hidden className="mb-1 min-w-3 flex-1 border-b border-dotted border-foreground/35" />
                          <span className="tabular-nums">
                            <span className="sr-only">lesson </span>
                            {entry.lesson}
                          </span>
                        </span>
                        <span className="block font-heading text-muted-foreground italic">{entry.course}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
        {whole || word ? null : (
          <Button size="lg" variant="outline" className="h-10 w-full sm:hidden" onClick={() => setWhole(true)}>
            Show the whole index
          </Button>
        )}

        <div className="mt-8 grid items-end gap-8 border-t pt-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="font-heading text-2xl font-medium tracking-tight text-balance">The next group starts on Monday, 1 February.</p>
            <p className="mt-1 text-sm text-muted-foreground">Eleven of twenty places are left.</p>
          </div>
          <Button size="lg" className="h-10 w-fit px-4" nativeButton={false} render={<a href="#courses" />}>
            Choose a course
          </Button>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-6 text-sm text-muted-foreground">
          <p className="mr-auto font-heading text-base font-semibold text-foreground">Quadrant</p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {pages.map((page) => (
                <li key={page.name}>
                  <a href={page.href} className={`rounded-sm py-1 ${link}`}>
                    {page.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p>Quadrant School, 14 Harbour Row, Falmouth</p>
        </div>
      </div>
    </footer>
  )
}
