"use client"

import * as React from "react"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto } from "@/lib/sample-photos"

import { average, CREDITS, lessons, moods, type Lesson } from "./data"
import { Ridge } from "./ridge"

export function ClassEffortBooking() {
  const calm = useReducedMotion()
  const [day, setDay] = React.useState("Today")
  const [mood, setMood] = React.useState(3)
  const [mine, setMine] = React.useState<string[]>([])

  const wish = moods[mood].effort
  const list = lessons.filter((lesson) => lesson.day === day).sort((a, b) => Math.abs(average(a) - wish) - Math.abs(average(b) - wish))
  const spent = lessons.filter((lesson) => mine.includes(lesson.id) && lesson.left > 0).reduce((sum, lesson) => sum + lesson.credits, 0)
  const left = CREDITS - spent
  const press = (lesson: Lesson) => setMine(mine.includes(lesson.id) ? mine.filter((id) => id !== lesson.id) : [...mine, lesson.id])

  return (
    <section aria-labelledby="class-effort-booking-title" className="w-full bg-background py-14 text-foreground sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end">
          <h2 id="class-effort-booking-title" className="font-heading text-4xl leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-7xl">
            How do you feel {day === "Today" ? "tonight" : "tomorrow"}?
          </h2>
          <div>
            <p aria-live="polite" className="mb-4 flex items-baseline justify-between gap-4">
              <span className="font-heading text-2xl font-semibold tracking-tight">{moods[mood].name}</span>
              <span className="text-sm text-muted-foreground">best match on top</span>
            </p>
            <Slider aria-label="How you feel" min={0} max={moods.length - 1} value={mood} marks onValueChange={(value) => setMood(Number(value))} formatValue={(value) => moods[value].name} />
          </div>
        </header>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <SegmentedControl value={day} onValueChange={(value) => setDay(String(value))} aria-label="Day">
            <SegmentedControlItem value="Today">Today</SegmentedControlItem>
            <SegmentedControlItem value="Tomorrow">Tomorrow</SegmentedControlItem>
          </SegmentedControl>
          <p role="status" className="flex items-center gap-2.5 text-sm text-muted-foreground">
            <span aria-hidden className="flex gap-1">
              {Array.from({ length: CREDITS }, (_, i) => (
                <span key={i} className={`h-4 w-2 transition-colors ${i < left ? "bg-foreground" : "bg-foreground/15"}`} />
              ))}
            </span>
            {left} of {CREDITS} credits left
          </p>
        </div>

        <ol className="mt-4 border-t">
          {list.map((lesson, i) => {
            const on = mine.includes(lesson.id)
            const full = lesson.left === 0
            const short = !on && !full && lesson.credits > left
            return (
              <motion.li key={lesson.id} layout={calm ? false : "position"} transition={{ type: "spring", stiffness: 300, damping: 34 }} className="relative grid grid-cols-[1fr_auto] items-end gap-x-4 border-b bg-background py-4 sm:h-32 sm:grid-cols-[6rem_1fr_auto] sm:gap-x-6">
                <span className="absolute inset-x-0 top-9 h-20 sm:top-3 sm:right-44 sm:bottom-0 sm:left-86 sm:h-auto lg:left-104">
                  <Ridge effort={lesson.effort} on={on || i === 0} />
                </span>
                <p className="relative self-start text-sm tabular-nums max-sm:col-span-2">
                  <span className="font-medium sm:block sm:text-base">{lesson.time}</span>
                  <span className="text-muted-foreground max-sm:ml-2">{lesson.effort.length * 5} min</span>
                </p>
                <div className="relative self-start max-sm:mt-20">
                  <h3 className="font-heading text-2xl leading-none font-semibold tracking-tight text-balance sm:max-w-54 sm:text-3xl lg:max-w-72 lg:text-4xl">{lesson.name}</h3>
                  <p className="mt-2 flex items-center gap-1.5 text-sm">
                    <img src={facePhoto(lesson.with)} alt="" className="size-5 rounded-full object-cover" />
                    {lesson.with}
                  </p>
                </div>
                <div className="relative flex flex-col items-end gap-1.5 sm:w-40 sm:self-center">
                  <Button variant={on ? "secondary" : i === 0 && !full ? "brand" : "outline"} disabled={short} aria-pressed={on} onClick={() => press(lesson)} aria-label={`${on ? "Cancel" : full ? "Join the waiting list for" : "Book"} ${lesson.name} at ${lesson.time}`}>
                    {on ? (full ? "Leave the list" : "Cancel") : full ? "Join the list" : lesson.credits === 1 ? "Book, 1 credit" : `Book, ${lesson.credits} credits`}
                  </Button>
                  <span className="text-xs text-muted-foreground">
                    {on ? (full ? `You are number ${(lesson.waiting ?? 0) + 1}` : "You are in") : short ? "Not enough credits" : full ? `Full, ${lesson.waiting} waiting` : lesson.left === 1 ? "One place left" : `${lesson.left} places left`}
                  </span>
                </div>
              </motion.li>
            )
          })}
        </ol>
        <p className="mt-4 text-sm text-pretty text-muted-foreground">The line is the effort, minute by minute. A list costs nothing until you get in, and you can cancel up to two hours before.</p>
      </div>
    </section>
  )
}
