"use client"

import * as React from "react"

import { Accordion } from "@/components/ui/accordion"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Slider, SliderLabel, SliderValue } from "@/components/ui/slider"

import { ChapterRow } from "./chapter-row"
import { plan, starts } from "./data"

export function CourseSyllabus() {
  const [start, setStart] = React.useState(starts[0].id)
  const [hours, setHours] = React.useState(1.5)
  const { rows, weeks, end } = plan(start, hours)
  const shown = Math.ceil(weeks)

  return (
    <section aria-labelledby="course-syllabus-title" className="w-full bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-end gap-x-6 gap-y-8 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
          <div>
            <h2 id="course-syllabus-title" className="font-heading text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
              Six chapters, at your pace
            </h2>
          </div>
          <div className="grid items-end gap-x-10 gap-y-6 rounded-xl bg-muted p-5 ring-1 ring-foreground/5 sm:grid-cols-[auto_minmax(0,1fr)] lg:ml-auto lg:w-full lg:max-w-3xl">
            <label className="grid gap-2 text-sm font-medium">
              You start on
              <NativeSelect size="lg" value={start} onChange={(event) => setStart(event.target.value)} className="w-full bg-background sm:w-52">
                {starts.map((item) => (
                  <NativeSelectOption key={item.id} value={item.id}>
                    {item.name}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </label>
            <Slider min={1} max={5} step={0.5} value={hours} onValueChange={(value) => setHours(Array.isArray(value) ? value[0] : value)} formatValue={(value) => `${value} hours a week`} className="sm:pb-2">
              <SliderLabel>Hours a week</SliderLabel>
              <SliderValue>{() => `${hours} hours`}</SliderValue>
            </Slider>
            <p aria-live="polite" className="border-t border-foreground/10 pt-4 text-pretty text-muted-foreground sm:col-span-2">
              You finish on <span className="font-heading text-xl font-medium text-foreground">{end}</span>
            </p>
          </div>
        </div>

        <div className="relative mt-10">
          {/* One line for every week, behind the bars. */}
          <div aria-hidden className="absolute inset-0 hidden gap-x-6 pr-8 lg:grid lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
            <div className="relative col-start-2">
              {Array.from({ length: shown }, (_, i) => (
                <span key={i} className="absolute inset-y-0 border-l border-dashed border-foreground/15" style={{ left: `${(i / shown) * 100}%` }}>
                  {shown < 7 || i % 2 === 0 ? <span className="block pl-2 text-xs leading-none whitespace-nowrap text-muted-foreground tabular-nums">Week {i + 1}</span> : null}
                </span>
              ))}
            </div>
          </div>
          <Accordion defaultValue={["fix"]} className="relative border-b lg:pt-7">
            {rows.map((row, i) => (
              <ChapterRow key={row.chapter.id} row={row} number={i + 1} weeks={weeks} shown={shown} />
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
