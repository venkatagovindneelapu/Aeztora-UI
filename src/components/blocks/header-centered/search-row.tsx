"use client"

import * as React from "react"
import { ArrowUpRightIcon, SearchIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"

import { stories } from "./data"

const tries = ["lighthouses", "tide", "working boats"]

/** Takes the place of the links while you search. Results hang below the header as one more layer. */
export function SearchRow({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = React.useState("")
  const words = query.trim().toLowerCase()
  const found = words
    ? stories.filter((story) =>
        `${story.title} ${story.section}`.toLowerCase().includes(words)
      )
    : stories.slice(0, 3)

  return (
    <div
      role="search"
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      className="absolute inset-0 z-10 animate-in bg-background duration-200 fade-in-0 motion-reduce:animate-none"
    >
      <div className="mx-auto flex h-full max-w-6xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <SearchIcon aria-hidden className="size-5 shrink-0 text-muted-foreground" />
        <input
          autoFocus
          type="search"
          aria-label="Search stories"
          placeholder="Search 212 stories"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-10 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
        />
        <Kbd className="max-sm:hidden">Esc</Kbd>
        <Button variant="ghost" size="icon" aria-label="Close search" onClick={onClose}>
          <XIcon />
        </Button>
      </div>

      <div className="absolute inset-x-0 top-full border-y bg-background shadow-floating">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
            {words
              ? `${found.length} ${found.length === 1 ? "story" : "stories"}`
              : "In this issue"}
          </p>
          {found.length ? (
            <ul className="mt-2 divide-y">
              {found.slice(0, 4).map((story) => (
                <li key={story.title}>
                  <a
                    href="#"
                    onClick={onClose}
                    className="group -mx-2 flex items-baseline gap-4 rounded-lg px-2 py-2.5 outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <span className="w-28 shrink-0 text-sm text-muted-foreground max-sm:hidden">
                      {story.section}
                    </span>
                    <span className="min-w-0 flex-1 truncate font-medium">{story.title}</span>
                    <span className="font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                      No. {story.issue} · {story.minutes} min
                    </span>
                    <ArrowUpRightIcon
                      aria-hidden
                      className="size-4 shrink-0 self-center text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">
              No story has those words. Try{" "}
              {tries.map((word, index) => (
                <React.Fragment key={word}>
                  {index ? ", " : ""}
                  <button
                    type="button"
                    onClick={() => setQuery(word)}
                    className="rounded-sm font-medium text-foreground underline underline-offset-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {word}
                  </button>
                </React.Fragment>
              ))}
              .
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
