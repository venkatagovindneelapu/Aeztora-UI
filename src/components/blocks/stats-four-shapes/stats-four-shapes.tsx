"use client"

import * as React from "react"
import { useInView } from "motion/react"

import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Switch } from "@/components/ui/switch"

import { Circles, Dial, Squares, Stair } from "./shapes"

type Cell = {
  id: string
  figure: string
  unit?: string
  text: string
  /** Shown while last year lies over the shape. */
  before: string
  className: string
  shape: (props: { seen: boolean; last: boolean; calm: boolean }) => React.ReactNode
}

const cells: Cell[] = [
  {
    id: "back",
    figure: "91",
    unit: "of 100",
    text: "tools come back on the day we agreed",
    before: "It was 74. The blue ones are new.",
    className: "lg:col-span-7",
    shape: (props) => <Squares {...props} now={91} before={74} />,
  },
  {
    id: "members",
    figure: "1,240",
    text: "neighbours with a card, twice as many as a year ago",
    before: "It was 610.",
    className: "lg:col-span-5 lg:border-l lg:pl-12",
    shape: (props) => <Circles {...props} now={1240} before={610} />,
  },
  {
    id: "out",
    figure: "268",
    unit: "days",
    text: "of the year our busiest drill was at somebody's home",
    before: "It was 190.",
    className: "lg:col-span-5",
    shape: (props) => <Dial {...props} now={268} before={190} />,
  },
  {
    id: "loans",
    figure: "12,000",
    text: "loans in four quarters, each bigger than the last",
    before: "It was 7,300. The dashed line is 2024.",
    className: "lg:col-span-7 lg:border-l lg:pl-12",
    shape: (props) => (
      <Stair {...props} now={[1900, 2600, 3400, 4100]} before={[1500, 1700, 1900, 2200]} labels={["Winter", "Spring", "Summer", "Autumn"]} />
    ),
  },
]

function ShapeCell({ cell, last }: { cell: Cell; last: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.4 })
  const calm = useReducedMotion()

  return (
    <div ref={ref} className={cn("flex flex-col justify-between gap-10 border-t py-8 sm:py-12", cell.className)}>
      <div>
        <p className="text-6xl leading-none font-semibold tracking-[-0.05em] tabular-nums sm:text-8xl">
          {cell.figure}
          {cell.unit ? <span className="ml-2 text-xl font-medium tracking-tight text-muted-foreground sm:text-2xl">{cell.unit}</span> : null}
        </p>
        <p className="mt-3 max-w-sm text-pretty text-muted-foreground">{cell.text}</p>
        <p
          aria-live="polite"
          className={cn("mt-1 min-h-6 font-medium text-brand transition-opacity duration-200", !last && "opacity-0")}
        >
          {last ? cell.before : ""}
        </p>
      </div>
      {cell.shape({ seen, last, calm })}
    </div>
  )
}

export function StatsFourShapes() {
  const [last, setLast] = React.useState(false)

  return (
    <section
      aria-labelledby="stats-four-shapes-title"
      className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 pb-8 sm:pb-12">
          <h2
            id="stats-four-shapes-title"
            className="max-w-xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            What a street gets from one shed of tools
          </h2>
          <label className="flex items-center gap-2.5 text-sm font-medium">
            <Switch checked={last} onCheckedChange={setLast} />
            Lay 2024 over it
          </label>
        </div>
        <div className="grid border-b lg:grid-cols-12 [&>*:nth-child(odd)]:lg:pr-12">
          {cells.map((cell) => (
            <ShapeCell key={cell.id} cell={cell} last={last} />
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">Loanshed, Bristol. From the lending book of 2025.</p>
      </div>
    </section>
  )
}
