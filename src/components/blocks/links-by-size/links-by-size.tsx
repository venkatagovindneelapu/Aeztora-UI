"use client"

import * as React from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { samplePhoto } from "@/lib/sample-photos"

import { arrange, sorts, type Sort } from "./data"
import { LinkRow } from "./link-row"

export function LinksBySize() {
  const [sort, setSort] = React.useState<Sort>("pressed")
  const [open, setOpen] = React.useState<string | null>(null)

  return (
    <section className="mx-auto grid max-w-7xl gap-x-14 gap-y-8 px-4 py-6 sm:px-6 sm:py-12 lg:grid-cols-[22rem_1fr] lg:px-8 lg:py-16">
      <header className="lg:sticky lg:top-16 lg:self-start">
        {/* Sample photo. Put your own in its place. */}
        <img src={samplePhoto("bread")} alt="Cut loaf of dark bread with an open crumb" className="h-44 w-full rounded-xl object-cover sm:h-64 lg:h-96" />
        <div className="mt-5 flex flex-wrap items-end justify-between gap-4 lg:block">
          <div>
            <h1 className="font-heading text-2xl font-semibold tracking-tight">Haver and Rye</h1>
            <p className="mt-1 text-sm text-muted-foreground">Bakery, 8 Kiln Road, the blue door</p>
          </div>
          <ToggleGroup aria-label="Order of the links" variant="tray" required className="lg:mt-6" value={[sort]} onValueChange={(value) => setSort(value[0] as Sort)}>
            {sorts.map((entry) => (
              <ToggleGroupItem key={entry.id} value={entry.id}>
                {entry.name}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      </header>

      <div className="@container min-w-0">
        <ul className="border-b">
          {arrange(sort).map(({ link, size }) => (
            <LinkRow
              key={link.id}
              link={link}
              size={size}
              note={sort === "new" ? link.since : `${link.presses.toLocaleString("en-US")} this week`}
              open={open === link.id}
              onOpen={() => setOpen(open === link.id ? null : link.id)}
            />
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">{sort === "pressed" ? "The more people press a link, the larger it stands." : sort === "new" ? "The newer a link, the larger it stands." : "Every link is the same size."}</p>
      </div>
    </section>
  )
}
