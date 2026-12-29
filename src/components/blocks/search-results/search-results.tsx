"use client"

import * as React from "react"
import { ArrowRightIcon, SearchIcon, SlidersHorizontalIcon, XIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Sheet, SheetBody, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { FIRST_YEAR, kinds, LAST_YEAR, related, search, sortFinds, type Kind, type Search, type Sort } from "./data"
import { Facets } from "./facets"
import { BestFind, FindGroup, kindLabel } from "./finds"

const wide: Omit<Search, "words"> = { years: [FIRST_YEAR, LAST_YEAR], places: [], free: false }
const FEW: Record<Kind, number> = { photo: 3, map: 2, letter: 2, tape: 2, person: 2 }

export function SearchResults() {
  const [query, setQuery] = React.useState<Search>({ words: "lighthouse", ...wide })
  const [tab, setTab] = React.useState<Kind | "all">("all")
  const [sort, setSort] = React.useState<Sort>("best")
  const [saved, setSaved] = React.useState<string[]>([])
  const field = React.useRef<HTMLInputElement>(null)

  const change = (edit: Partial<Search>) => setQuery((now) => ({ ...now, ...edit }))
  const found = sortFinds(search(query), sort, query.words)
  const shown = tab === "all" ? found : found.filter((item) => item.kind === tab)
  const best =
    tab === "all" && sort === "best" && query.words.trim()
      ? found.find((item) => item.kind === "photo" || item.kind === "map")
      : undefined
  const narrowed =
    Number(query.years[0] > FIRST_YEAR || query.years[1] < LAST_YEAR) + query.places.length + Number(query.free)
  const props = {
    words: query.words,
    saved,
    onSave: (id: string) =>
      setSaved((all) => (all.includes(id) ? all.filter((other) => other !== id) : [...all, id])),
  }

  function ask(words: string) {
    setQuery({ words, ...wide })
    setTab("all")
  }

  return (
    <div className="min-h-svh w-full bg-background text-foreground">
      <header className="mx-auto max-w-7xl px-4 pt-6 sm:px-8 sm:pt-10">
        <div className="flex items-center justify-between gap-4 text-sm">
          <p className="font-medium">Saltmarsh County Archive</p>
          <p aria-live="polite" className="text-muted-foreground tabular-nums">
            {saved.length} saved
          </p>
        </div>
        <label className="mt-6 flex items-center gap-3 border-b-2 border-foreground pb-3 transition-colors focus-within:border-ring sm:mt-8 sm:gap-4">
          <SearchIcon aria-hidden className="size-6 shrink-0 sm:size-8" />
          <span className="sr-only">Search the archive</span>
          <input
            ref={field}
            type="search"
            autoComplete="off"
            spellCheck={false}
            placeholder="Search the archive"
            value={query.words}
            onChange={(event) => change({ words: event.target.value })}
            className="min-w-0 flex-1 bg-transparent text-3xl font-semibold tracking-tight outline-none placeholder:text-muted-foreground/60 sm:text-5xl [&::-webkit-search-cancel-button]:hidden"
          />
          {query.words ? (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Clear search"
              onClick={() => {
                change({ words: "" })
                field.current?.focus()
              }}
            >
              <XIcon />
            </Button>
          ) : null}
        </label>
        <div className="mt-3 flex flex-wrap items-center gap-x-1 gap-y-1 text-sm">
          <span className="mr-1 text-muted-foreground">Try also</span>
          {related.map((word) => (
            <Button key={word} variant="secondary" size="xs" onClick={() => ask(word)}>
              {word}
            </Button>
          ))}
        </div>

        <div className="mt-6 flex items-end justify-between gap-x-6 border-b max-lg:flex-col max-lg:items-stretch">
          <Tabs value={tab} onValueChange={(value) => setTab(value as Kind | "all")} className="min-w-0">
            <TabsList
              variant="line"
              aria-label="Kind"
              className="no-scrollbar -mb-px max-w-full justify-start gap-3 overflow-x-auto overflow-y-hidden group-data-horizontal/tabs:h-10"
            >
              {[{ id: "all", label: "Everything" }, ...kinds].map((item) => (
                <TabsTrigger key={item.id} value={item.id} className="flex-none px-1">
                  {item.label}
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {item.id === "all" ? found.length : found.filter((one) => one.kind === item.id).length}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="flex items-center gap-2 py-2 max-lg:order-first max-lg:pb-1">
            <Sheet>
              <SheetTrigger render={<Button variant="outline" size="sm" className="lg:hidden" />}>
                <SlidersHorizontalIcon data-icon="inline-start" />
                Narrow down
                {narrowed ? <Badge className="h-4 px-1.5">{narrowed}</Badge> : null}
              </SheetTrigger>
              <SheetContent side="left" size="default">
                <SheetHeader>
                  <SheetTitle>Narrow down</SheetTitle>
                </SheetHeader>
                <SheetBody>
                  <Facets query={query} onQuery={change} />
                </SheetBody>
                <SheetFooter>
                  <SheetClose render={<Button />}>Show {found.length} finds</SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
            <NativeSelect
              size="sm"
              aria-label="Order"
              value={sort}
              onChange={(event) => setSort(event.target.value as Sort)}
              className="max-lg:ml-auto"
            >
              <NativeSelectOption value="best">Best match</NativeSelectOption>
              <NativeSelectOption value="oldest">Oldest first</NativeSelectOption>
              <NativeSelectOption value="newest">Newest first</NativeSelectOption>
            </NativeSelect>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl items-start gap-x-12 px-4 pt-6 pb-16 sm:px-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside aria-label="Narrow down" className="sticky top-6 hidden lg:block">
          <Facets query={query} onQuery={change} />
          {narrowed ? (
            <Button variant="outline" size="sm" className="mt-5 w-full" onClick={() => change(wide)}>
              Clear {narrowed} {narrowed === 1 ? "filter" : "filters"}
            </Button>
          ) : null}
        </aside>

        <main className="grid min-w-0 gap-10">
          <p role="status" className="sr-only">
            {shown.length} finds
          </p>
          {best ? <BestFind key={best.id} item={best} {...props} /> : null}
          {kinds.map(({ id }) => {
            const items = shown.filter((item) => item.kind === id && item !== best)
            if (!items.length) return null
            const few = tab === "all" ? items.slice(0, FEW[id]) : items
            return (
              <section key={id} aria-label={kindLabel(id)}>
                {tab === "all" ? (
                  <div className="mb-4 flex items-baseline justify-between gap-4">
                    <h2 className="text-lg font-semibold tracking-tight">{kindLabel(id)}</h2>
                    {few.length < items.length ? (
                      <Button variant="ghost" size="sm" className="-mr-2.5" onClick={() => setTab(id)}>
                        {items.length - few.length} more
                        <ArrowRightIcon data-icon="inline-end" />
                      </Button>
                    ) : null}
                  </div>
                ) : null}
                <FindGroup kind={id} items={few} {...props} />
              </section>
            )
          })}
          {shown.length ? null : (
            <div className="rounded-xl border border-dashed border-input px-6 py-16 text-center">
              <p className="text-lg font-semibold tracking-tight">
                Nothing here for {query.words.trim() ? `\u201c${query.words.trim()}\u201d` : "these filters"}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Check the spelling, use fewer words or take a filter off.
              </p>
              <div className="mt-5 flex justify-center gap-2">
                <Button variant="outline" onClick={() => { change(wide); setTab("all") }}>
                  Clear filters
                </Button>
                <Button onClick={() => ask("lighthouse")}>Search lighthouse</Button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
