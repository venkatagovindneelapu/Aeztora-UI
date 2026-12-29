"use client"

import * as React from "react"
import { TreesIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { brand, farthest, tries, type Answer } from "./data"
import { WayOut } from "./way-out"

export function AccountLocked() {
  const [answers, setAnswers] = React.useState<Record<string, Answer>>({})
  const strangers = Object.values(answers).filter((one) => one === "other").length
  const left = tries.length - Object.keys(answers).length

  return (
    <section className="flex min-h-svh w-full flex-col bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex items-center gap-2 font-medium"><TreesIcon className="size-5" />{brand}</header>

        <div className="my-auto grid items-start gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
          <div className="min-w-0">
            <h1 className="max-w-2xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">Five wrong passwords, so we locked the door</h1>
            <p className="mt-4 max-w-xl text-pretty text-muted-foreground sm:text-lg">Your money is where it was. Look through the tries of tonight and say which ones were yours.</p>

            <ol className="mt-8 border-t sm:mt-10">
              {tries.map((one) => {
                const answer = answers[one.id]
                return (
                  <li key={one.id} className={cn("grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3 border-b py-4 md:grid-cols-[4.5rem_minmax(0,1.2fr)_minmax(0,1fr)_auto]")}>
                    <span className={cn("self-start font-heading text-2xl leading-none font-semibold tabular-nums md:self-center", answer === "other" && "text-destructive")}>{one.time}</span>
                    <span className="min-w-0">
                      <span className="block font-medium">{one.place}</span>
                      <span className="block text-sm text-muted-foreground">{one.device}</span>
                    </span>
                    <span className="min-w-0 text-sm max-md:col-start-2">
                      <span className="block">{one.typed}</span>
                      {/* How far away it was, as a bar. */}
                      <span className="mt-2 flex items-center gap-2 text-muted-foreground">
                        <span aria-hidden className="relative h-1 w-24 bg-foreground/10">
                          <span className={cn("absolute inset-y-0 left-0", one.away > 200 ? "bg-destructive" : "bg-foreground/60")} style={{ width: `${Math.max(4, (one.away / farthest) * 100)}%` }} />
                        </span>
                        <span className="tabular-nums">{one.away ? `${one.away.toLocaleString("en-US")} km away` : "At home"}</span>
                      </span>
                    </span>
                    <SegmentedControl aria-label={`Try at ${one.time} in ${one.place}`} size="lg" value={answer ?? ""} onValueChange={(next) => setAnswers((now) => ({ ...now, [one.id]: next as Answer }))} className="max-md:col-start-2">
                      <SegmentedControlItem value="me">Me</SegmentedControlItem>
                      <SegmentedControlItem value="other">Not me</SegmentedControlItem>
                    </SegmentedControl>
                  </li>
                )
              })}
            </ol>
          </div>
          <div className="lg:sticky lg:top-8">
            <WayOut left={left} strangers={strangers} />
          </div>
        </div>
      </div>
    </section>
  )
}
