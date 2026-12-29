"use client"

import * as React from "react"
import { motion } from "motion/react"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { LONG, type Reward } from "./data"

/** A reward on a string. On a wide screen it hangs from its number on the tape, on a phone it is a row in a list. */
export function RewardTag({ reward, index, points, planned, taken, onTake }: { reward: Reward; index: number; points: number; planned: number; taken: boolean; onTake: () => void }) {
  const calm = useReducedMotion()
  const reached = points >= reward.points
  const soon = !reached && points + planned >= reward.points
  return (
    <li className="lg:absolute lg:top-0 lg:left-(--at) lg:w-34 lg:-translate-x-1/2 xl:w-40" style={{ "--at": `${(reward.points / LONG) * 100}%` } as React.CSSProperties}>
      <motion.div key={`${reached}${soon}`} initial={calm ? false : { rotate: index % 2 ? 5 : -5 }} animate={{ rotate: 0 }} transition={{ type: "spring", stiffness: 60, damping: 5 }} className="origin-top">
        <span aria-hidden className={cn("mx-auto block w-px max-lg:hidden", index % 2 ? "h-20" : "h-7", reached || soon ? "bg-foreground" : "bg-foreground/25")} />
        <div className={cn("flex items-center gap-3 rounded-lg border bg-card p-1.5 shadow-raised lg:block", soon && "border-chart-2")}>
          <img src={samplePhoto(reward.photo)} alt="" className={cn("size-16 shrink-0 rounded-md object-cover transition-[opacity,filter] duration-300 lg:aspect-4/3 lg:h-auto lg:w-full", !reached && !soon && "opacity-40 grayscale")} />
          <div className="min-w-0 flex-1 max-lg:py-1 lg:px-1.5 lg:pt-2">
            <p className="truncate text-sm font-medium">{reward.name}</p>
            <p className="text-xs text-muted-foreground tabular-nums">{taken ? "Taken today" : reached ? `${reward.points} points` : soon ? "Yours with this purchase" : `${reward.points - points} points to go`}</p>
          </div>
          <Button variant={reached && !taken ? "default" : "ghost"} disabled={!reached || taken} onClick={onTake} className="max-lg:mr-1.5 lg:mt-2 lg:w-full" aria-label={taken ? `${reward.name} is on its way` : `Take ${reward.name} for ${reward.points} points`}>
            {taken ? <CheckIcon /> : null}
            {taken ? "On its way" : "Take it"}
          </Button>
        </div>
      </motion.div>
    </li>
  )
}
