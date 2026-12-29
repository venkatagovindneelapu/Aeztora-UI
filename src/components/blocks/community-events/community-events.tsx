"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { CheckIcon, MapPinIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { meetups, type Meetup } from "./data"
import { Face } from "./face"
import { MonthGrid } from "./month-grid"

const me = "Nell Fairlie"

function Row({ meetup, going, onGoing }: { meetup: Meetup; going: boolean; onGoing: () => void }) {
  const full = meetup.yes >= meetup.room
  const people = full ? meetup.yes : meetup.yes + (going ? 1 : 0)
  const left = meetup.room - people
  const faces = going && !full ? [me, ...meetup.going] : meetup.going
  return (
    <article className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 gap-y-4 border-t py-6 sm:grid-cols-[4.5rem_minmax(0,1fr)_11rem] sm:gap-x-6">
      <p className="leading-none">
        <span className={cn("block text-sm font-medium", going ? "text-brand" : "text-muted-foreground")}>{meetup.weekday}</span>
        <span className="mt-1.5 block font-heading text-4xl font-semibold tracking-tighter tabular-nums sm:text-5xl">{meetup.day}</span>
        <span className="mt-2 block text-sm text-muted-foreground tabular-nums">{meetup.time}</span>
      </p>
      <div className="min-w-0">
        <h3 className="font-heading text-lg leading-snug font-semibold tracking-tight text-balance sm:text-xl">{meetup.title}</h3>
        <p className="mt-1 text-[0.9375rem] leading-relaxed text-pretty text-muted-foreground">{meetup.text}</p>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPinIcon aria-hidden className="size-4 shrink-0" />
          {meetup.place}, with {meetup.host}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
          <Button size="lg" variant={going ? "secondary" : "outline"} aria-pressed={going} onClick={onGoing}>
            {going ? <CheckIcon className="text-brand" /> : null}
            {full ? (going ? "You are first in line" : "Tell me if a place opens") : going ? "You are going" : "I will be there"}
          </Button>
          <div className="flex items-center gap-2.5">
            <ul aria-label="Going" className="flex -space-x-2">
              <AnimatePresence initial={false} mode="popLayout">
                {faces.map((name) => (
                  <motion.li key={name} layout="position" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", bounce: 0.4, duration: 0.45 }}>
                    <Face name={name} className="ring-2 ring-background" />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <p aria-live="polite" className="text-sm text-muted-foreground tabular-nums">
              {people} going, <span className={cn(left <= 3 && "text-warning")}>{left ? `${left} ${left === 1 ? "place" : "places"} left` : "full"}</span>
            </p>
          </div>
        </div>
      </div>
      <img src={samplePhoto(meetup.photo)} alt={meetup.alt} className="aspect-16/9 w-full rounded-xl object-cover ring-1 ring-foreground/10 max-sm:order-first max-sm:col-span-2 sm:aspect-4/3" />
    </article>
  )
}

export function CommunityEvents({
  underBar = false,
}: {
  /** A bar 56 pixels high sticks to the top of the page. The month then stops below it. */
  underBar?: boolean
}) {
  const [going, setGoing] = React.useState<string[]>(["hull"])
  const [day, setDay] = React.useState<number>()
  const shown = meetups.filter((meetup) => !day || meetup.day === day)
  const mine = meetups.filter((meetup) => going.includes(meetup.id) && meetup.yes < meetup.room).map((meetup) => meetup.day)

  return (
    <section aria-labelledby="events-title" className="mx-auto grid w-full max-w-7xl items-start gap-x-14 gap-y-8 px-4 pt-10 pb-24 sm:px-6 md:pb-14 lg:grid-cols-[19rem_minmax(0,1fr)] lg:px-8">
      <div className={cn("min-w-0 lg:sticky", underBar ? "lg:top-20" : "lg:top-10")}>
        <h2 id="events-title" className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
          See you there
        </h2>
        <p aria-live="polite" className="mt-1 mb-5 text-sm text-muted-foreground">
          {mine.length ? `You said yes to ${mine.length} of ${meetups.length} meetups this month.` : `${meetups.length} meetups this month. Say yes to one.`}
        </p>
        <MonthGrid busy={meetups.map((meetup) => meetup.day)} mine={mine} day={day} onDay={setDay} />
        {day ? (
          <Button variant="outline" className="mt-3 w-full" onClick={() => setDay(undefined)}>
            Show the whole month
          </Button>
        ) : null}
      </div>
      <ul className="border-b">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((meetup) => (
            <motion.li key={meetup.id} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} transition={{ type: "spring", bounce: 0.05, duration: 0.45 }}>
              <Row meetup={meetup} going={going.includes(meetup.id)} onGoing={() => setGoing(going.includes(meetup.id) ? going.filter((id) => id !== meetup.id) : [...going, meetup.id])} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  )
}
