"use client"

import * as React from "react"

import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { notes, photo, quote } from "./data"
import { NoteBars } from "./note-bars"

/** A quote set like a printed page. Point at a claim and its footnote answers, or the other way round. */
export function TestimonialFootnotes() {
  const [active, setActive] = React.useState<number | null>(null)
  const id = React.useId()
  const point = (note: number) => ({
    onPointerEnter: () => setActive(note),
    onPointerLeave: () => setActive(null),
    onFocus: () => setActive(note),
    onBlur: () => setActive(null),
  })

  return (
    <section aria-label="What the yard says" className="w-full py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between gap-6 border-b border-foreground pb-3 font-serif text-sm">
          <span className="italic">Keelbook, letters from the yards</span>
          <span className="tabular-nums">14</span>
        </div>

        <figure className="grid gap-x-12 gap-y-10 pt-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:pt-14">
          <div className="flex items-end gap-5 lg:flex-col lg:items-start">
            <img src={photo} alt="A man in the frame of a wooden hull, bent over his work" className="aspect-[4/5] w-36 object-cover object-[62%_50%] ring-1 ring-foreground/10 sm:w-48 lg:w-full" />
            <figcaption className="flex items-center gap-3 text-sm">
              <img src={facePhoto("Gustav")} alt="" className="size-10 rounded-full object-cover" />
              <span>
                <span className="block font-medium">Gustav Lindqvist</span>
                <span className="block text-muted-foreground">Runs Norrvik boatyard</span>
              </span>
            </figcaption>
          </div>

          <blockquote className="font-serif text-[1.75rem]/[1.36] tracking-[-0.015em] text-pretty sm:text-[2.5rem]/[1.32] lg:text-[3.1rem]/[1.28]">
            {quote.map(({ text, note }) =>
              note === undefined ? (
                <span key={text} className={cn("transition-opacity duration-200 motion-reduce:transition-none", active !== null && "opacity-45")}>
                  {text}
                </span>
              ) : (
                <a
                  key={text}
                  href={`#${id}-${note}`}
                  aria-describedby={`${id}-${note}`}
                  {...point(note)}
                  className={cn(
                    "box-decoration-clone underline decoration-foreground/25 decoration-1 underline-offset-[0.18em] transition-[background-color,opacity,text-decoration-color] duration-200 outline-none motion-reduce:transition-none",
                    active === note && "bg-brand/20 decoration-brand decoration-2",
                    active !== null && active !== note && "opacity-45"
                  )}
                >
                  {text}
                  <sup className="ml-0.5 font-sans text-[0.4em] font-medium text-brand no-underline">{note + 1}</sup>
                </a>
              )
            )}
          </blockquote>
        </figure>

        <div className="mt-14 w-28 border-t border-foreground" />
        <ol className="mt-2 grid sm:grid-cols-2 lg:grid-cols-4">
          {notes.map((note, at) => (
            <li
              key={note.source}
              id={`${id}-${at}`}
              {...point(at)}
              className={cn(
                "relative scroll-mt-10 border-b py-5 pr-6 transition-opacity duration-200 motion-reduce:transition-none lg:border-b-0",
                active !== null && active !== at && "opacity-50"
              )}
            >
              <div className="flex items-start gap-3">
                <span className="w-3 shrink-0 text-xs font-medium text-brand tabular-nums">{at + 1}</span>
                <div className="min-w-0">
                  <NoteBars bars={note.bars} since={note.since} on={active === at} />
                  <p className="mt-4 font-serif text-2xl tracking-tight tabular-nums">{note.value}</p>
                  <p className="mt-1.5 text-sm text-pretty">{note.label}</p>
                  <p className="mt-3 text-xs text-muted-foreground">{note.source}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
