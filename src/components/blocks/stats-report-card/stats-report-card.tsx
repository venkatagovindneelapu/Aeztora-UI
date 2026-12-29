"use client"

import * as React from "react"
import { motion } from "motion/react"
import { ArrowDownIcon, ArrowUpIcon, EqualIcon } from "lucide-react"

import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Switch } from "@/components/ui/switch"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { markers, overall, points, subjects, type Grade, type MarkerId } from "./data"

/** The letter lands like a stamp whenever it changes. */
function Mark({ grade, delay = 0, className }: { grade: Grade; delay?: number; className?: string }) {
  const calm = useReducedMotion()
  return (
    <motion.span
      key={grade}
      initial={calm ? false : { scale: 1.5, rotate: -10, opacity: 0.2 }}
      animate={{ scale: 1, rotate: 0, opacity: 1 }}
      transition={{ type: "spring", duration: 0.35, bounce: 0.35, delay }}
      className={cn("block w-fit leading-none font-semibold tracking-tight", grade === "A" ? "text-brand" : "text-foreground", className)}
    >
      {grade}
    </motion.span>
  )
}

function Change({ now, before }: { now: Grade; before: Grade }) {
  const step = points[now] - points[before]
  const Icon = step > 0 ? ArrowUpIcon : step < 0 ? ArrowDownIcon : EqualIcon
  return (
    <span className={cn("flex items-center gap-1 text-sm", step > 0 ? "text-success" : step < 0 ? "text-destructive" : "text-muted-foreground")}>
      <Icon aria-hidden className="size-3.5" />
      {step > 0 ? "up from" : step < 0 ? "down from" : "same as"} {before}
    </span>
  )
}

export function StatsReportCard() {
  const [marker, setMarker] = React.useState<MarkerId>("customers")
  const [last, setLast] = React.useState(true)
  const who = markers.find((item) => item.id === marker)?.who

  return (
    <section aria-labelledby="stats-report-card-title" className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <SegmentedControl aria-label="Who gives the marks" value={marker} onValueChange={(value) => setMarker(value as MarkerId)}>
            {markers.map((item) => (
              <SegmentedControlItem key={item.id} value={item.id}>
                {item.name}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <label className="flex min-h-8 items-center gap-2.5 text-sm">
            <Switch checked={last} onCheckedChange={setLast} />
            Compare with last year
          </label>
        </div>

        <div className="mt-6 rounded-xl border bg-muted p-1">
          <div className="grid rounded-lg bg-card shadow-raised ring-1 ring-foreground/10 lg:grid-cols-[19rem_minmax(0,1fr)]">
            <div className="flex flex-col border-b p-6 sm:p-8 lg:border-r lg:border-b-0">
              <h2 id="stats-report-card-title" className="font-heading text-4xl leading-none font-semibold tracking-tight">
                School report
              </h2>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-sm lg:grid-cols-1">
                {[
                  ["Pupil", "Osterlee Heating"],
                  ["Year", "2025"],
                  ["Days absent", "2, both in the big frost"],
                  ["Marked by", who],
                ].map(([label, value]) => (
                  <div key={label} className="border-b pb-2">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="mt-0.5 font-medium text-pretty lg:min-h-5">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex items-end gap-5 lg:mt-auto lg:block lg:pt-10">
                <p className="text-sm text-muted-foreground max-lg:order-2 max-lg:pb-2">All subjects together</p>
                <Mark key={`${marker}-${overall(marker, 0)}`} grade={overall(marker, 0)} className="text-[7rem] tracking-[-0.06em] lg:mt-3 lg:text-[13rem]" />
              </div>
            </div>

            <ol className="lg:grid lg:auto-rows-fr">
              {subjects.map((subject, index) => {
                const [now, before] = subject.marks[marker]
                return (
                  <li
                    key={subject.name}
                    className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-x-4 border-b px-6 py-5 last:border-b-0 sm:grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,1fr)] sm:gap-x-6 sm:px-8 sm:py-6"
                  >
                    <Mark key={`${marker}-${now}`} grade={now} delay={index * 0.05} className="row-span-2 self-start text-7xl sm:row-span-1 sm:self-center" />
                    <div>
                      <h3 className="text-lg font-semibold">{subject.name}</h3>
                      <p className="text-sm text-pretty text-muted-foreground">{subject.about}</p>
                      <div className={cn("mt-1.5 transition-opacity duration-200", !last && "invisible opacity-0")}>
                        <Change now={now} before={before} />
                      </div>
                    </div>
                    <p className="mt-2 text-pretty max-sm:col-start-2 sm:mt-0 sm:min-h-12 sm:border-l sm:pl-6">{subject.remark[marker]}</p>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>

        <p className="mt-5 text-sm text-pretty text-muted-foreground">
          A is what we would tell a friend about, D is what we would hide. We print both and hang the sheet in the van.
        </p>
      </div>
    </section>
  )
}
