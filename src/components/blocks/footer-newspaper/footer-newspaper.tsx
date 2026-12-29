"use client"

import * as React from "react"
import { ArrowUpIcon, ChevronLeftIcon, ChevronRightIcon, PhoneIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { columns, corrections, desks, legal } from "./data"

const link =
  "underline-offset-4 decoration-brand decoration-2 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"

/** The back page: who to ring, what we got wrong, and where everything is. */
export function FooterNewspaper() {
  const [at, setAt] = React.useState(0)
  const correction = corrections[at]
  const turn = (by: number) =>
    setAt((now) => (now + by + corrections.length) % corrections.length)

  return (
    <footer className="w-full bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8 lg:pt-20">
        <div aria-hidden className="border-t-3 border-foreground">
          <div className="mt-0.5 border-t border-foreground" />
        </div>

        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 py-6">
          <p className="font-heading text-4xl leading-none font-semibold tracking-[-0.03em] sm:text-5xl">
            The Skarness Packet
          </p>
          <p className="max-w-md text-sm text-pretty text-muted-foreground">
            Named after the boat that brought the mail. Owned by 2,140 of its
            readers, printed on Fish Street, and never once late because of the
            weather.
          </p>
        </div>

        <div className="grid border-t border-foreground lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <nav
            aria-label="All pages"
            className="grid grid-cols-2 gap-x-6 gap-y-8 py-6 sm:grid-cols-3 lg:pr-8"
          >
            {columns.map(({ title, links }) => (
              <div key={title}>
                <h2 className="text-sm font-semibold">{title}</h2>
                <ul className="mt-2">
                  {links.map(({ label, to }) => (
                    <li key={label}>
                      <a
                        href={`#${to}`}
                        className={`inline-block py-1.5 text-sm text-muted-foreground hover:text-foreground ${link}`}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <section
            aria-label="Ring the paper"
            className="border-t py-6 lg:border-t-0 lg:border-l lg:pl-8"
          >
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <PhoneIcon aria-hidden className="size-4" />
              Ring a person, not a menu
            </h2>
            <ul className="mt-2 divide-y">
              {desks.map(({ desk, who, phone, note }) => (
                <li
                  key={desk}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 py-1.5 text-sm sm:grid-cols-[6rem_minmax(0,1fr)_8.5rem_auto]"
                >
                  <span className="font-medium">{desk}</span>
                  <span className="text-muted-foreground max-sm:col-start-1">
                    {who}
                  </span>
                  <span className="text-right text-xs text-muted-foreground max-sm:col-start-2 max-sm:row-start-2">
                    {note}
                  </span>
                  <a
                    href={`tel:${phone.replaceAll(" ", "")}`}
                    className={`py-1 text-right font-medium tabular-nums max-sm:col-start-2 max-sm:row-start-1 ${link}`}
                  >
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section
          aria-label="Corrections"
          className="grid items-center gap-x-8 gap-y-3 border-y py-4 sm:grid-cols-[auto_minmax(0,1fr)_auto]"
        >
          <h2 className="text-sm font-semibold">What we got wrong</h2>
          <p aria-live="polite" className="min-h-14 font-heading text-lg leading-7 sm:min-h-7">
            <span key={at} className="block animate-in duration-200 fade-in-0 motion-reduce:animate-none">
              <span className="mr-2 text-base text-muted-foreground">{correction.date}</span>
              {correction.text}
            </span>
          </p>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" aria-label="Newer correction" onClick={() => turn(-1)}>
              <ChevronLeftIcon />
            </Button>
            <Button variant="outline" size="icon" aria-label="Older correction" onClick={() => turn(1)}>
              <ChevronRightIcon />
            </Button>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pt-5 text-xs text-muted-foreground">
          <p>© 2026 The Skarness Packet Society, 14 Fish Street, Skarness</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {legal.map((label) => (
              <li key={label}>
                <a href="#" className={`inline-block py-1.5 hover:text-foreground ${link}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.scrollTo({ top: 0 })}
          >
            <ArrowUpIcon data-icon="inline-start" />
            Back to the top
          </Button>
        </div>
      </div>
    </footer>
  )
}
