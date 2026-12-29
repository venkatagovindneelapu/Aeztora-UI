"use client"

import * as React from "react"

import { departments, firstThings, states, type ThingState } from "./data"
import { RowsPage, ThingsPage, Title } from "./pages"
import { SideLevel } from "./side-level"
import { TopLevel } from "./top-level"

const itemsOf = (department: string, things: typeof firstThings) =>
  department === "things"
    ? states.map((state) => ({ id: state.id as string, name: state.name, count: things.filter((thing) => thing.state === state.id).length }))
    : (departments.find((item) => item.id === department)?.pages ?? []).map((page) => ({ id: page.id, name: page.name, count: page.rows.length }))

export function SidebarTwoLevels({ current = "show" }: { current?: string }) {
  const [things, setThings] = React.useState(firstThings)
  const [open, setOpen] = React.useState(() => departments.find((item) => item.pages.some((page) => page.id === current))?.id ?? "things")
  const [way, setWay] = React.useState(1)
  // Each department remembers the page you left it on.
  const [pages, setPages] = React.useState<Record<string, string>>({ things: "show", rooms: "now", visitors: "week", shop: "shelf", [open]: current })
  const main = React.useRef<HTMLElement>(null)

  const items = itemsOf(open, things)
  const page = pages[open]
  const state = states.find((item) => item.id === page)
  const rows = departments.find((item) => item.id === open)?.pages.find((item) => item.id === page)
  const shown = open === "things" ? state : rows

  function openDepartment(id: string) {
    const place = (name: string) => departments.findIndex((item) => item.id === name)
    setWay(place(id) >= place(open) ? 1 : -1)
    setOpen(id)
    main.current?.scrollTo({ top: 0 })
  }

  return (
    <div className="flex h-svh min-h-160 flex-col overflow-hidden bg-background text-foreground">
      <TopLevel open={open} onOpen={openDepartment} />
      <div className="flex min-h-0 flex-1 max-md:flex-col">
        <SideLevel department={open} way={way} items={items} open={page} onOpen={(id) => setPages({ ...pages, [open]: id })} />
        <main ref={main} className="min-h-0 min-w-0 flex-1 overflow-y-auto">
          <div className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-10">
            {shown ? <Title name={shown.name} note={shown.note} /> : null}
            {open === "things" && state ? (
              <ThingsPage state={state.id} things={things} onMove={(id, next: ThingState) => setThings(things.map((thing) => (thing.id === id ? { ...thing, state: next, place: { show: "Hall 2", store: "Shelf 1", loan: "On its way", repair: "Workshop" }[next] } : thing)))} />
            ) : null}
            {rows ? <RowsPage page={rows} /> : null}
          </div>
        </main>
      </div>
    </div>
  )
}
