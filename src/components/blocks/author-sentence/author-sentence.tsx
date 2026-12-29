"use client"

import * as React from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { facePhoto } from "@/lib/sample-photos"

import { count, pieces, type Tag } from "./data"
import { Marks } from "./marks"

const SHORT = 6

export function AuthorSentence() {
  const [tag, setTag] = React.useState<Tag | null>("boat")
  const [open, setOpen] = React.useState<number | null>(null)
  const [all, setAll] = React.useState(false)

  const pick = (next: Tag | null) => {
    setTag(next === tag ? null : next)
    setOpen(null)
    setAll(false)
  }
  const found = pieces.map((piece, index) => ({ ...piece, index })).filter((piece) => !tag || piece.tags.includes(tag)).reverse()
  const list = all ? found : found.slice(0, SHORT)
  const one = open === null ? null : pieces[open]

  const number = (value: number, of: Tag | null, words: string) => (
    <button
      type="button"
      aria-pressed={tag === of}
      onClick={() => pick(of)}
      className="cursor-pointer underline decoration-foreground/25 decoration-2 underline-offset-[0.14em] transition-colors outline-none hover:decoration-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:text-brand aria-pressed:decoration-brand"
    >
      <span className="tabular-nums">{value}</span> {words}
    </button>
  )

  return (
    <section aria-labelledby="author-sentence-title" className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 id="author-sentence-title" className="sr-only">
          Rhona Bell, reporter
        </h2>
        <p className="font-heading text-3xl leading-[1.25] font-semibold tracking-tight text-pretty sm:text-5xl sm:leading-[1.2] lg:text-6xl lg:leading-[1.18]">
          <Avatar className="mr-[0.25em] inline-flex size-[1em] align-[-0.12em]">
            <AvatarImage src={facePhoto("Rhona")} alt="" />
            <AvatarFallback>RB</AvatarFallback>
          </Avatar>
          Rhona Bell has written {number(pieces.length, null, "pieces")} for The Weekly Marl: {number(count("boat"), "boat", "about boats")}, {number(count("night"), "night", "at night")},{" "}
          {number(count("prize"), "prize", "that won something")}, {number(count("wrong"), "wrong", "that were wrong")} and say so at the top, and {number(count("slow"), "slow", "that took two years")}.
        </p>

        <div className="mt-12 sm:mt-16">
          <Marks tag={tag} open={open} onOpen={(index) => setOpen(open === index ? null : index)} />
        </div>

        <div className="mt-8 grid gap-x-12 gap-y-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div aria-live="polite" className="text-sm">
            {one ? (
              <>
                <p className="text-muted-foreground tabular-nums">
                  {one.month} {one.year}, {one.minutes} min
                </p>
                <p className="mt-1 font-heading text-2xl leading-tight font-semibold tracking-tight text-balance">{one.title}</p>
                <a href="#article" className="mt-3 inline-flex h-8 items-center font-medium underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                  Read it
                </a>
              </>
            ) : (
              <p className="max-w-64 text-pretty text-muted-foreground">
                A tall column is a long read. Press one, or a number in the sentence. Tips go to{" "}
                <a href="#mail" className="text-foreground underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                  rhona@weeklymarl.example
                </a>
              </p>
            )}
          </div>
          <div>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {list.map((piece) => (
                <li key={piece.title} className="border-t">
                  <a href="#article" className="group flex min-h-14 items-baseline gap-4 py-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                    <span className="w-10 shrink-0 font-mono text-xs text-muted-foreground tabular-nums">{piece.year}</span>
                    <span className="font-medium text-balance underline-offset-4 group-hover:underline">{piece.title}</span>
                    <span className="ml-auto shrink-0 text-xs text-muted-foreground tabular-nums">{piece.minutes} min</span>
                  </a>
                </li>
              ))}
            </ul>
            {found.length > SHORT && (
              <Button variant="outline" className="mt-4" aria-expanded={all} onClick={() => setAll(!all)}>
                {all ? "Show the newest only" : `Show all ${found.length}`}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
