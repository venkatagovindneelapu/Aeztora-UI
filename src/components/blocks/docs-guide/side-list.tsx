"use client"

import * as React from "react"
import { SearchInput } from "@/components/ui/search-input"
import { cn } from "@/lib/utils"
import { guides, OPEN } from "./data"

export function SideList() {
  const [query, setQuery] = React.useState("")
  const found = guides
    .map((group) => ({ ...group, items: group.items.filter((item) => item.toLowerCase().includes(query.trim().toLowerCase())) }))
    .filter((group) => group.items.length)

  return (
    <nav aria-label="Guides" className="text-sm">
      <SearchInput aria-label="Find a guide" placeholder="Find a guide" value={query} onValueChange={setQuery} />
      {found.map((group) => (
        <div key={group.title} className="mt-6">
          <h2 className="font-medium">{group.title}</h2>
          <ul className="mt-1.5 border-l">
            {group.items.map((item) => (
              <li key={item}>
                <a
                  href="#docs"
                  aria-current={item === OPEN ? "page" : undefined}
                  className={cn("-ml-px flex min-h-8 items-center border-l pl-3 outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50", item === OPEN ? "border-brand font-medium text-foreground" : "border-transparent text-muted-foreground hover:border-foreground/40")}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {found.length ? null : <p role="status" className="mt-6 text-muted-foreground">No guide has that in its name.</p>}
    </nav>
  )
}
