"use client"

import * as React from "react"
import { motion } from "motion/react"
import { ArrowRightIcon, RefreshCwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { cards, goal } from "./data"
import { Postcard } from "./postcard"

/** How the cards lie, from the top of the pile down. */
const lies = [
  { x: "0%", y: "0%", rotate: -1.5 },
  { x: "9%", y: "-7%", rotate: 5 },
  { x: "-10%", y: "5%", rotate: -8 },
  { x: "7%", y: "10%", rotate: 9 },
  { x: "-6%", y: "-10%", rotate: 3 },
]

export function StoryPostcards() {
  const [top, setTop] = React.useState(0)
  const [turned, setTurned] = React.useState(false)
  const [leaving, setLeaving] = React.useState<number | null>(null)
  const calm = useReducedMotion()
  const card = cards[top]

  const put = (next: number) => {
    setTurned(false)
    setLeaving(calm ? null : top)
    setTop(next)
  }

  return (
    <section aria-labelledby="story-postcards-title" className="w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 id="story-postcards-title" className="mx-auto max-w-3xl text-center font-heading text-3xl font-semibold tracking-tight text-balance sm:text-6xl">
          One tent, a whole year, five postcards
        </h2>

        <div className="relative mx-auto mt-16 aspect-3/2 w-[86%] max-w-3xl sm:mt-20">
          {cards.map((item, index) => {
            const rank = (index - top + cards.length) % cards.length
            const first = rank === 0
            const lie = lies[rank]
            const away = leaving === index
            return (
              <motion.div
                key={item.id}
                initial={false}
                animate={away ? { x: ["0%", "88%", lie.x], y: ["0%", "-6%", lie.y], rotate: [-1.5, 14, lie.rotate], zIndex: [9, 9, 0] } : { ...lie, zIndex: 5 - rank }}
                transition={calm ? { duration: 0 } : away ? { duration: 0.75, times: [0, 0.45, 1], ease: "easeInOut", zIndex: { duration: 0.75, times: [0, 0.45, 0.46] } } : { type: "spring", duration: 0.6, bounce: 0.15 }}
                onAnimationComplete={() => away && setLeaving(null)}
                className="absolute inset-0 perspective-[110rem]"
              >
                <button
                  type="button"
                  tabIndex={first ? 0 : -1}
                  aria-hidden={!first}
                  aria-label={first ? (turned ? `The back: ${item.text} Turn to the photo` : `Card from ${item.place}. Turn over and read`) : undefined}
                  onClick={() => (first ? setTurned(!turned) : put(index))}
                  className={cn(
                    "relative size-full cursor-pointer outline-none transform-3d focus-visible:ring-3 focus-visible:ring-ring",
                    !calm && "transition-transform duration-600 ease-[cubic-bezier(.3,.9,.3,1)]",
                    first && turned && "rotate-y-180"
                  )}
                >
                  <Postcard card={item} turned={first && turned} />
                </button>
              </motion.div>
            )
          })}
        </div>

        <div className="mx-auto mt-16 grid max-w-3xl items-center gap-x-8 gap-y-6 sm:mt-28 sm:grid-cols-[1fr_auto]">
          <div>
            <p aria-live="polite" className="flex items-baseline gap-2">
              <span className="font-heading text-3xl font-semibold tracking-tight tabular-nums">Night {card.night}</span>
              <span className="text-muted-foreground">{card.place}</span>
            </p>
            <div className="relative mt-3 h-6">
              <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-foreground/25" />
              <span aria-hidden className={cn("absolute top-1/2 left-0 h-0.5 w-full origin-left -translate-y-1/2 bg-brand", !calm && "transition-transform duration-500")} style={{ transform: `scaleX(${card.night / goal})` }} />
              {cards.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Night ${item.night}, ${item.place}`}
                  aria-current={index === top || undefined}
                  onClick={() => index !== top && put(index)}
                  style={{ left: `${(item.night / goal) * 100}%` }}
                  className="group absolute top-1/2 grid size-8 -translate-1/2 place-items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className={cn("size-3 rounded-full border-2 border-background transition-transform group-hover:scale-130", index === top ? "scale-130 bg-brand" : item.night < card.night ? "bg-brand" : "bg-foreground/50")} />
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="lg" onClick={() => setTurned(!turned)}>
              <RefreshCwIcon data-icon="inline-start" />
              {turned ? "See the photo" : "Read the back"}
            </Button>
            <Button size="lg" onClick={() => put((top + 1) % cards.length)}>
              Next card
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
