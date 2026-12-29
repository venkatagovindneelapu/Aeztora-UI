"use client"

import * as React from "react"
import { LayoutGroup } from "motion/react"
import { ArrowRightIcon, RotateCcwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { myOrder, nameOf, others, places, runRounds } from "./data"
import { Lane } from "./lane"
import { MyOrder } from "./my-order"

export function PollRunoff() {
  const [order, setOrder] = React.useState(myOrder)
  const [step, setStep] = React.useState(0)
  const group = React.useId()
  const voters = [{ name: "You", order }, ...others]
  const rounds = runRounds(voters)
  const at = Math.min(step, rounds.length - 1)
  const round = rounds[at]
  const before = rounds[at - 1]
  const needed = Math.floor(voters.length / 2) + 1
  const slots = needed + 2

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div className="max-w-2xl">
          <p className="text-sm text-muted-foreground">Team day in May, 18 people have voted</p>
          <h2 className="mt-2 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl" aria-live="polite">
            {round.winner ? `${nameOf(round.winner)} it is` : `Nobody has ${needed} yet`}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <SegmentedControl aria-label="Round" size="lg" value={String(at)} onValueChange={(value) => setStep(Number(value))}>
            {rounds.map((_, i) => (
              <SegmentedControlItem key={i} value={String(i)} aria-label={`Round ${i + 1}`}>
                {i + 1}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          {round.winner ? (
            <Button variant="outline" size="lg" onClick={() => setStep(0)}>
              <RotateCcwIcon data-icon="inline-start" />
              From the start
            </Button>
          ) : (
            <Button size="lg" onClick={() => setStep(at + 1)}>
              Next round
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          )}
        </div>
      </div>

      <div className="mt-10 grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div>
          <div className="relative">
          <div aria-hidden className="absolute -top-1 bottom-0 z-1 border-l border-dashed border-foreground/50" style={{ left: `${(needed / slots) * 100}%` }}>
            <span className="absolute -top-5 -translate-x-1/2 text-xs whitespace-nowrap text-muted-foreground">More than half</span>
          </div>
          <LayoutGroup id={group}>
            <ol className="border-t">
              {places.map((place) => {
                const people = round.groups[place.id]
                return (
                  <Lane
                    key={place.id}
                    name={place.name}
                    detail={place.detail}
                    people={people ?? []}
                    fresh={people && before ? people.filter((person) => !before.groups[place.id].includes(person)) : []}
                    slots={Math.max(slots, people?.length ?? 0)}
                    state={!people ? "out" : round.winner === place.id ? "won" : round.out === place.id ? "last" : "in"}
                  />
                )
              })}
            </ol>
          </LayoutGroup>
          </div>
          <p className="mt-4 min-h-10 text-sm text-muted-foreground" aria-live="polite">
            {before?.out ? `${nameOf(before.out)} had the fewest people, so it left. Its people, marked in blue, went to the next choice on their own list.` : "Everybody stands behind their first choice."}
          </p>
        </div>

        <div>
          <h3 className="font-heading text-lg font-semibold">Your order</h3>
          <p className="mt-1 mb-4 text-sm text-muted-foreground">Move them and the count runs again. A second choice never hurts your first.</p>
          <MyOrder order={order} onOrder={setOrder} />
        </div>
      </div>
    </section>
  )
}
