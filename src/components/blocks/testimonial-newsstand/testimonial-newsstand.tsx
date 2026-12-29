"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import { papers } from "./data"
import { FrontPage } from "./front-page"

/** Papers standing in a rack. Pull one up and it shows the lines it wrote. */
export function TestimonialNewsstand() {
  const [at, setAt] = React.useState(1)

  return (
    <section aria-labelledby="stand-title" className="w-full overflow-x-clip py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 id="stand-title" className="font-heading text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-6xl">
            Dusk, in the papers
          </h2>
          <p className="max-w-xs text-muted-foreground">A reading lamp by Otto Ley. Five papers wrote about it this winter. Pull one out of the rack.</p>
        </div>

        <div className="relative mt-6 xl:-mt-2">
          <ul
            // The rack moves sideways only. Tabbing to a low paper would otherwise pull it up.
            onScroll={(event) => {
              if (event.currentTarget.scrollTop) event.currentTarget.scrollTop = 0
            }}
            className="flex h-[35.5rem] items-end overflow-x-auto overflow-y-hidden motion-safe:scroll-smooth px-1 [scrollbar-width:none] sm:px-8 xl:overflow-x-visible xl:overflow-y-clip"
          >
            {papers.map((paper, place) => {
              const open = place === at
              return (
                <li
                  key={paper.name}
                  className={cn(
                    "group relative w-56 shrink-0 transition-transform duration-500 ease-[cubic-bezier(.25,.9,.3,1)] not-first:-ml-24 motion-reduce:transition-none sm:w-64 sm:not-first:-ml-20 xl:w-[21%] xl:not-first:-ml-[1.25%]",
                    paper.cover ? "h-[25.5rem]" : "h-[27.5rem]",
                    open ? "z-10 -translate-y-[6.85rem]" : "translate-y-[6.5rem] hover:translate-y-[5rem]"
                  )}
                >
                  <FrontPage paper={paper} open={open} />
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-label={open ? `Put ${paper.name} back` : `Pull out ${paper.name}`}
                    onClick={(event) => {
                      setAt(open ? -1 : place)
                      // On a small screen the rack scrolls, so the picked paper comes to the middle.
                      const item = event.currentTarget.parentElement
                      const rack = item?.parentElement
                      if (item && rack) rack.scrollTo({ left: item.offsetLeft - (rack.clientWidth - item.offsetWidth) / 2 })
                    }}
                    className="absolute inset-0 z-1 cursor-pointer outline-none focus-visible:ring-3 focus-visible:ring-ring"
                  />
                </li>
              )
            })}
          </ul>
          {/* The front of the rack. The papers stand behind it. */}
          <div className="relative z-20 -mt-28 h-28 border bg-card shadow-overlay">
            <span aria-hidden className="absolute inset-x-0 top-2 border-t" />
            <div className="flex h-full items-center justify-between gap-6 px-5 pt-2 sm:px-8">
              <p aria-live="polite" className="min-w-0 text-sm">
                <span className="block truncate font-medium">{at < 0 ? "Nothing in your hand" : papers[at].name}</span>
                <span className="block truncate text-muted-foreground">{at < 0 ? "Pull out a paper to read what it wrote" : papers[at].line}</span>
              </p>
              <p className="shrink-0 text-right text-sm">
                <span className="block font-heading text-3xl leading-none font-semibold tracking-tight tabular-nums">91/100</span>
                <span className="mt-1 block text-muted-foreground">the bench report</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
