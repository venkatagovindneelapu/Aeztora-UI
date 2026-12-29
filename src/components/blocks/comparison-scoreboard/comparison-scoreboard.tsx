"use client"

import * as React from "react"
import { PlusIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { cn } from "@/lib/utils"

import { rivals, rounds, us, weWin, write, type RivalId } from "./data"
import { Digit } from "./digit"

export function ComparisonScoreboard() {
  const [rival, setRival] = React.useState<RivalId>("halden")
  const [out, setOut] = React.useState<string[]>([])
  const played = rounds.filter((round) => !out.includes(round.id))
  const ours = played.filter((round) => weWin(round, rival)).length
  const theirs = played.length - ours
  const them = rivals.find((item) => item.id === rival)?.name

  const flip = (id: string) => setOut((now) => (now.includes(id) ? now.filter((other) => other !== id) : [...now, id]))

  return (
    <section
      aria-labelledby="comparison-scoreboard-title"
      className="w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <h2 id="comparison-scoreboard-title" className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
            Twelve rounds, measured on the same Sunday
          </h2>
          <SegmentedControl aria-label="Play against" value={rival} onValueChange={(value) => setRival(value as RivalId)}>
            {rivals.map((item) => (
              <SegmentedControlItem key={item.id} value={item.id}>
                {item.name}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-px border-y bg-border">
          {[
            { name: us, score: ours, ahead: ours > theirs },
            { name: them, score: theirs, ahead: theirs > ours },
          ].map((side, at) => (
            <div key={at} className={cn("bg-background py-5 sm:pb-8", at === 0 ? "pr-4 sm:pr-8" : "pl-4 sm:pl-8")}>
              <p className="flex items-center gap-2.5 text-lg font-medium sm:text-2xl">
                {side.name}
                <span aria-hidden className={cn("size-2.5 rounded-full bg-brand transition-opacity", !side.ahead && "opacity-0")} />
              </p>
              <Digit value={side.score} ahead={side.ahead} />
            </div>
          ))}
        </div>

        <div aria-hidden className="grid grid-cols-12">
          {rounds.map((round) => {
            const gone = out.includes(round.id)
            const won = weWin(round, rival)
            return (
              <span key={round.id} className="relative h-12 border-r border-b last:border-r-0">
                <span
                  className={cn(
                    "absolute inset-x-0 top-0 h-1/2 transition-[transform,opacity] duration-300 motion-reduce:transition-none",
                    won ? "bg-brand" : "translate-y-full bg-foreground/35",
                    gone && "opacity-0"
                  )}
                />
              </span>
            )
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <p className="max-w-xl text-pretty text-muted-foreground">
            Strike out what does not matter to you. The score is counted again.
          </p>
          <p role="status" className="text-sm text-muted-foreground tabular-nums">
            <span className="sr-only">
              {us} {ours}, {them} {theirs}.
            </span>{" "}
            {played.length} of {rounds.length} rounds count
            {out.length ? (
              <Button variant="link" size="sm" onClick={() => setOut([])}>
                Put all back
              </Button>
            ) : null}
          </p>
        </div>

        <ul className="mt-4 grid gap-x-12 border-t lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-6">
          {rounds.map((round) => {
            const gone = out.includes(round.id)
            const won = weWin(round, rival)
            return (
              <li key={round.id} className="border-b">
                <button
                  type="button"
                  aria-pressed={gone}
                  aria-label={`Strike out ${round.name}: ${us} ${write(round.ours, round.unit)}, ${them} ${write(round[rival], round.unit)}`}
                  onClick={() => flip(round.id)}
                  className="group grid w-full grid-cols-[4.75rem_minmax(0,1fr)_4.75rem_1.5rem] items-center gap-x-3 py-3.5 text-left tabular-nums outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 sm:grid-cols-[6rem_minmax(0,1fr)_6rem_1.5rem]"
                >
                  <span className={cn("sm:text-lg", won ? "font-semibold" : "text-muted-foreground", gone && "text-muted-foreground")}>
                    {write(round.ours, round.unit)}
                  </span>
                  <span className={cn("relative w-fit text-sm", gone && "text-muted-foreground")}>
                    {round.name}
                    <span
                      className={cn(
                        "absolute top-1/2 -right-1 -left-1 h-px origin-left bg-foreground transition-transform duration-300 motion-reduce:transition-none",
                        !gone && "scale-x-0"
                      )}
                    />
                  </span>
                  <span className={cn("text-right sm:text-lg", won ? "text-muted-foreground" : "font-semibold", gone && "font-normal text-muted-foreground")}>
                    {write(round[rival], round.unit)}
                  </span>
                  <span className="text-muted-foreground group-hover:text-foreground">
                    {gone ? <PlusIcon className="size-4" /> : <XIcon className="size-4" />}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
