"use client"

import * as React from "react"
import { ShoppingBagIcon, Undo2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Slider } from "@/components/ui/slider"

import { LONG, rewards, START } from "./data"
import { RewardTag } from "./reward-tag"
import { Tape } from "./tape"

export function LoyaltyTape() {
  const [points, setPoints] = React.useState(START)
  const [planned, setPlanned] = React.useState(110)
  const [taken, setTaken] = React.useState<string[]>([])

  const total = Math.min(LONG, points + planned)
  const next = rewards.find((reward) => reward.points > total)
  const spent = taken.reduce((sum, id) => sum + rewards.find((reward) => reward.id === id)!.points, 0)

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <div>
          <p className="text-muted-foreground">Plank &amp; Peg card, one point for every pound</p>
          <h2 className="mt-1 font-heading text-4xl font-semibold tracking-tight sm:text-6xl" aria-live="polite">
            <NumberTicker value={points} /> points long
          </h2>
        </div>
        <div className="w-full sm:w-96">
          <div className="flex items-baseline justify-between gap-4 text-sm">
            <p className="text-muted-foreground">If you buy something for</p>
            <p className="text-2xl font-semibold tabular-nums">£{planned}</p>
          </div>
          <Slider aria-label="Planned purchase in pounds" min={0} max={300} step={5} value={planned} onValueChange={(value) => setPlanned(value as number)} className="mt-3" />
          <div className="mt-4 flex items-center gap-2">
            <Button
              disabled={!planned}
              onClick={() => {
                setPoints(total)
                setPlanned(0)
              }}
            >
              <ShoppingBagIcon />
              Count it in
            </Button>
            <Button
              variant="ghost"
              disabled={points === START && !taken.length}
              onClick={() => {
                setPoints(START)
                setTaken([])
              }}
            >
              <Undo2Icon />
              Wind back
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <Tape points={points} planned={planned} />
        <ul className="relative grid gap-2 max-lg:mt-6 sm:grid-cols-2 lg:mr-20 lg:-mt-2 lg:block lg:h-80 xl:h-84">
          {rewards.map((reward, index) => (
            <RewardTag
              key={reward.id}
              reward={reward}
              index={index}
              points={points}
              planned={planned}
              taken={taken.includes(reward.id)}
              onTake={() => {
                setTaken([...taken, reward.id])
                setPoints(points - reward.points)
              }}
            />
          ))}
        </ul>
      </div>

      <p className="mt-6 border-t pt-5 text-sm text-muted-foreground" aria-live="polite">
        {next ? `After £${next.points - total} more, ${next.name.toLowerCase()} is within reach.` : "Everything on the tape is within reach."} {spent ? `You have spent ${spent} points today.` : "Points stay good for three years."}
      </p>
    </section>
  )
}
