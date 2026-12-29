"use client"

import * as React from "react"
import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { cabins, SHEET } from "./data"
import { doorOf, Elevation, Measure, Person } from "./elevation"

const euro = new Intl.NumberFormat("en-US", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })

export function ShowcaseCabinLineup() {
  const calm = useReducedMotion()
  const [chosen, setChosen] = React.useState(1)
  const [tall, setTall] = React.useState(172)
  const strip = React.useRef<HTMLDivElement>(null)
  const cabin = cabins[chosen]
  const { ground } = SHEET
  // The person stands just left of the door, so the lintel is right beside the head.
  const stand = cabin.x + doorOf[cabin.id] - 32

  function choose(index: number) {
    setChosen(index)
    const box = strip.current
    if (!box) return
    const middle = ((cabins[index].x + cabins[index].width / 2) / SHEET.width) * box.scrollWidth
    box.scrollTo({ left: middle - box.clientWidth / 2, behavior: calm ? "instant" : "smooth" })
  }

  return (
    <section className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto grid max-w-360 items-end gap-x-12 gap-y-8 px-4 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:px-8">
        <h2 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">Stand next to all four before one stands in your garden</h2>
        <div className="border-t pt-4">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-sm">How tall are you?</span>
            <output className="font-heading text-3xl font-semibold tracking-tight tabular-nums">
              {tall} <span className="text-base font-medium text-muted-foreground">cm</span>
            </output>
          </div>
          <Slider aria-label="Your height" className="mt-3" min={120} max={205} value={tall} onValueChange={(value) => setTall(Number(value))} formatValue={(value) => `${value} centimetres`} />
        </div>
      </div>

      <div ref={strip} role="group" aria-label="The four cabins drawn to scale" tabIndex={0} className="relative mt-10 overflow-x-auto outline-none [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-ring/50">
        <svg viewBox={`0 0 ${SHEET.width} ${SHEET.height}`} className="mx-auto block w-full max-w-360 min-w-[58rem]" aria-hidden>
          {[1, 2, 3, 4].map((metre) => (
            <g key={metre} className="text-foreground">
              <path d={`M112 ${ground - metre * 100}H${SHEET.width}`} stroke="currentColor" strokeOpacity="0.13" strokeDasharray="3 6" vectorEffect="non-scaling-stroke" />
              <text x="53" y={ground - metre * 100 + 7} className="fill-muted-foreground text-[20px] tabular-nums">
                {metre} m
              </text>
            </g>
          ))}
          {cabins.map((item, index) => (
            <g key={item.id} transform={`translate(${item.x} ${ground})`} className="cursor-pointer" onClick={() => choose(index)}>
              <Elevation cabin={item} on={index === chosen} />
              <rect x="-20" y={-item.height} width={item.width + 40} height={item.height} fill="transparent" />
            </g>
          ))}
          <motion.g key={cabin.id} initial={calm ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: calm ? 0 : 0.25 }}>
            <Measure from={[cabin.x, ground + 44]} to={[cabin.x + cabin.width, ground + 44]} label={`${cabin.width} cm wide`} side={36} />
            <Measure from={[cabin.x + cabin.width + 44, ground]} to={[cabin.x + cabin.width + 44, ground - cabin.height]} label={`${cabin.height}`} />
          </motion.g>
          <motion.g initial={false} animate={{ x: stand }} transition={calm ? { duration: 0 } : { type: "spring", stiffness: 60, damping: 15 }}>
            <g transform={`translate(0 ${ground}) scale(${tall / 175})`} stroke="var(--background)" strokeWidth="5" paintOrder="stroke">
              <Person />
            </g>
          </motion.g>
          <path d={`M0 ${ground}H${SHEET.width}`} stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <path d={Array.from({ length: 142 }, (_, i) => `M${i * 15 + 12} ${ground}l-12 14`).join("")} stroke="currentColor" strokeOpacity="0.3" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <div className="mx-auto mt-2 max-w-360 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 border-t border-l lg:grid-cols-4">
          {cabins.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={index === chosen}
              onClick={() => choose(index)}
              className={cn("relative border-r border-b p-4 text-left transition-colors outline-none hover:bg-muted/60 focus-visible:z-1 focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-5", index === chosen && "bg-card")}
            >
              <span className={cn("absolute inset-x-0 -top-px h-0.5 origin-left bg-foreground transition-transform duration-300 motion-reduce:transition-none", index === chosen ? "scale-x-100" : "scale-x-0")} />
              <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="font-heading text-2xl font-semibold tracking-tight">{item.name}</span>
                <span className="text-sm text-muted-foreground tabular-nums">{item.floor}</span>
              </span>
              <span className="mt-2 block text-sm text-pretty text-muted-foreground">{item.use}</span>
              <span className="mt-4 block text-sm font-medium tabular-nums">{euro.format(item.price)}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid items-center gap-x-10 gap-y-6 lg:grid-cols-[1fr_auto]">
          <dl aria-live="polite" className="grid gap-x-10 gap-y-4 sm:grid-cols-3">
            <Fact term="Above your head in the doorway" value={`${cabin.door - tall} cm`} warn={cabin.door - tall < 5} />
            <Fact term="Above your head at the ridge" value={`${cabin.inside - tall} cm`} />
            <Fact term="Time to put it up" value={cabin.days} />
          </dl>
          <Button size="lg" nativeButton={false} render={<a href="#plans" />} className="max-sm:w-full">
            Get the drawings of this size
          </Button>
        </div>
      </div>
    </section>
  )
}

function Fact({ term, value, warn }: { term: string; value: string; warn?: boolean }) {
  return (
    <div>
      <dt className="text-sm text-muted-foreground">{term}</dt>
      <dd className="mt-0.5 text-lg font-medium tabular-nums">
        {value}
        {warn ? <span className="ml-2 text-sm font-normal text-warning">Mind your head</span> : null}
      </dd>
    </div>
  )
}
