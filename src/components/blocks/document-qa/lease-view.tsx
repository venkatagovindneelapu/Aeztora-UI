"use client"

import * as React from "react"
import { ChevronDownIcon, ChevronUpIcon, SparklesIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/ui/search-input"
import { cn } from "@/lib/utils"
import { clauses, file, piecesOf, points } from "./lease"

const splitBy = (text: string, query: string) => {
  const at: string[] = []
  let rest = text
  for (let found = query ? rest.toLowerCase().indexOf(query) : -1; found >= 0; found = rest.toLowerCase().indexOf(query)) {
    at.push(rest.slice(0, found), rest.slice(found, found + query.length))
    rest = rest.slice(found + query.length)
  }
  return [...at, rest]
}

/** Text with every match of the search marked. */
function Found({ text, query }: { text: string; query: string }) {
  return splitBy(text, query).map((piece, index) =>
    index % 2 ? (
      <mark key={index} data-match="" className="rounded-xs bg-warning/25 text-inherit data-current:bg-warning/60">
        {piece}
      </mark>
    ) : (
      piece
    )
  )
}

export function LeaseView({
  sources,
  source,
  onExplain,
}: {
  /** The points the open answer rests on. */
  sources: string[]
  source: string | null
  onExplain: (title: string) => void
}) {
  const body = React.useRef<HTMLDivElement>(null)
  const [query, setQuery] = React.useState("")
  const [match, setMatch] = React.useState(0)

  const term = query.trim().toLowerCase()
  const found = term.length < 2 ? "" : term
  const count = !found
    ? 0
    : [...clauses.map((clause) => clause.title), ...points.flatMap((point) => piecesOf(point).map((piece) => piece.text))].reduce(
        (sum, text) => sum + (splitBy(text, found).length - 1) / 2,
        0
      )

  const goTo = (index: number) => {
    const marks = body.current?.querySelectorAll<HTMLElement>("[data-match]") ?? []
    if (!marks.length) return
    const next = (index + marks.length) % marks.length
    marks.forEach((mark, at) => mark.toggleAttribute("data-current", at === next))
    marks[next].scrollIntoView({ block: "center" })
    setMatch(next)
  }

  return (
    <section aria-label="Document" className="flex min-h-0 min-w-0 flex-1 flex-col">
      <div className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
        <h2 className="min-w-0 truncate text-sm font-medium max-md:hidden">{file.name}</h2>
        <SearchInput
          size="sm"
          placeholder="Find in the lease"
          value={query}
          onValueChange={(value) => {
            setQuery(value)
            setMatch(-1)
          }}
          onKeyDown={(event) => event.key === "Enter" && goTo(match + (event.shiftKey ? -1 : 1))}
          className="w-full md:ml-auto md:w-60"
        >
          {found && (
            <span role="status" className="text-xs whitespace-nowrap tabular-nums">
              {count ? `${match >= 0 ? `${match + 1} of ` : ""}${count}` : "None"}
            </span>
          )}
        </SearchInput>
        {count > 0 && (
          <div className="flex">
            <Button variant="ghost" size="icon-sm" aria-label="Previous match" onClick={() => goTo(match - 1)}>
              <ChevronUpIcon />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Next match" onClick={() => goTo(match + 1)}>
              <ChevronDownIcon />
            </Button>
          </div>
        )}
      </div>

      <div
        ref={body}
        tabIndex={0}
        role="region"
        aria-label="Lease text"
        className="relative min-h-0 flex-1 overflow-y-auto outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
      >
        <div className="mx-auto max-w-2xl px-4 pt-8 pb-20 sm:px-8 sm:pt-10">
          <h1 className="text-xl font-semibold tracking-tight text-balance">{file.title}</h1>
          <p className="mt-1.5 text-sm text-pretty text-muted-foreground">{file.about}</p>
          {clauses.map((clause, index) => (
            <React.Fragment key={clause.number}>
              {clause.page !== clauses[index - 1]?.page && (
                <p className="mt-8 flex items-center gap-3 text-xs text-muted-foreground tabular-nums after:h-px after:flex-1 after:bg-border">
                  Page {clause.page} of {file.pages}
                </p>
              )}
              <section className="group/clause mt-5">
                <div className="flex h-8 items-center">
                  <h2 className="flex min-w-0 text-[0.9375rem] font-semibold">
                    <span className="w-10 shrink-0 tabular-nums">{clause.number}</span>
                    <Found text={clause.title} query={found} />
                  </h2>
                  <Button
                    variant="outline"
                    size="sm"
                    aria-label={`Explain “${clause.title}”`}
                    className="ml-auto opacity-0 group-hover/clause:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100"
                    onClick={() => onExplain(clause.title)}
                  >
                    <SparklesIcon data-icon="inline-start" />
                    Explain
                  </Button>
                </div>
                {clause.points.map((point) => {
                  const number = sources.indexOf(point.id) + 1
                  return (
                    <div key={point.id} id={`point-${point.id}`} className="flex py-1.5 text-[0.9375rem] leading-7">
                      <span className="w-10 shrink-0 text-sm leading-7 text-muted-foreground tabular-nums">{point.id}</span>
                      <p className="min-w-0 flex-1 text-pretty">
                        {piecesOf(point).map((piece, at) =>
                          piece.quote && number ? (
                            <mark
                              key={at}
                              className={cn(
                                "rounded-xs box-decoration-clone py-0.5 text-inherit transition-colors duration-200 motion-reduce:transition-none",
                                source === point.id ? "bg-brand/25 dark:bg-brand/40" : "bg-brand/10 dark:bg-brand/20"
                              )}
                            >
                              <Found text={piece.text} query={found} />
                            </mark>
                          ) : (
                            <Found key={at} text={piece.text} query={found} />
                          )
                        )}
                        {number > 0 && <span className="sr-only"> (source {number})</span>}
                      </p>
                    </div>
                  )
                })}
              </section>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
