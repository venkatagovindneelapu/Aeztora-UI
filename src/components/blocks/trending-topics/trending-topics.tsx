"use client"

import * as React from "react"
import { motion } from "motion/react"
import { ArrowDownRightIcon, ArrowUpRightIcon, CheckIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Sparkline } from "@/components/ui/sparkline"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { ranges, trends, type Range } from "./data"

const sum = (counts: number[]) => counts.reduce((total, count) => total + count, 0)
const steps: Record<Range, string> = { day: "Posts today, every three hours", week: "Posts this week, per day", month: "Posts this month, per week" }

export function TrendingTopics() {
  const [range, setRange] = React.useState<Range>("day")
  const [follows, setFollows] = React.useState<string[]>(["Boat repair"])
  const list = trends.map((trend) => ({ ...trend, posts: sum(trend.counts[range]) })).toSorted((a, b) => b.posts - a.posts)

  return (
    <section aria-labelledby="trending-title" className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="trending-title" className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
            Everybody is talking about
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">Counted from posts within 100 km of Kelder Bay.</p>
        </div>
        <SegmentedControl aria-label="Time" value={range} onValueChange={(value) => setRange(value as Range)}>
          {ranges.map(({ id, name }) => (
            <SegmentedControlItem key={id} value={id}>
              {name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <ol className="border-b">
        {list.map((trend, index) => {
          const change = Math.round((trend.posts / trend.before[range] - 1) * 100)
          const up = change >= 0
          const on = follows.includes(trend.name)
          const Arrow = up ? ArrowUpRightIcon : ArrowDownRightIcon
          return (
            <motion.li
              key={trend.name}
              layout="position"
              transition={{ type: "spring", bounce: 0.08, duration: 0.5 }}
              className="group grid grid-cols-[1.75rem_minmax(0,1fr)_auto_auto] items-center gap-x-3 border-t py-4 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto_auto] md:grid-cols-[4rem_minmax(0,1fr)_8rem_7rem_auto] md:gap-x-6 lg:grid-cols-[4rem_minmax(0,1fr)_9rem_8rem_7rem_auto]"
            >
              <span className={cn("font-heading text-3xl font-semibold tracking-tighter tabular-nums sm:text-5xl", index === 0 ? "text-brand" : "text-muted-foreground/60")}>{index + 1}</span>
              <div className="min-w-0">
                <h3 className="truncate font-heading text-lg leading-tight font-semibold tracking-tight sm:text-xl">{trend.name}</h3>
                <p className="mt-0.5 text-sm text-pretty sm:truncate text-muted-foreground">{trend.why}</p>
              </div>
              <span aria-hidden className="flex -space-x-5 max-lg:hidden">
                {trend.photos.map((photo, at) => (
                  <img
                    key={photo}
                    src={samplePhoto(photo)}
                    alt=""
                    className={cn("size-14 rounded-lg object-cover ring-3 ring-background transition-transform duration-300 ease-out motion-reduce:transition-none", at === 0 && "group-hover:-translate-x-2 group-hover:-rotate-4", at === 2 && "group-hover:translate-x-2 group-hover:rotate-4")}
                  />
                ))}
              </span>
              <Sparkline key={range} data={trend.counts[range]} label={`${trend.name}. ${steps[range]}`} variant="area" showEnd className={cn("h-11 w-32 max-md:hidden", index > 0 && "text-foreground/60")} />
              <p className="text-right tabular-nums">
                <span className="block font-semibold">{trend.posts.toLocaleString("en-US")}</span>
                <span className={cn("flex items-center justify-end gap-0.5 text-xs", up ? "text-success" : "text-muted-foreground")}>
                  <Arrow aria-hidden className="size-3.5" />
                  {Math.abs(change)}% {up ? "more" : "fewer"}
                </span>
              </p>
              <Button
                variant={on ? "secondary" : "outline"}
                size="icon-lg"
                aria-pressed={on}
                aria-label={on ? `Stop following ${trend.name}` : `Follow ${trend.name}`}
                onClick={() => setFollows(on ? follows.filter((name) => name !== trend.name) : [...follows, trend.name])}
              >
                {on ? <CheckIcon className="text-brand" /> : <PlusIcon />}
              </Button>
            </motion.li>
          )
        })}
      </ol>
    </section>
  )
}
