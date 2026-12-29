"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { Pattern } from "@/components/ui/pattern"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { days, first, hoursOf, last } from "./data"

/** Two odd weeks at a glance. The bars are the hours, the headline is the answer for one day. */
export function BannerHolidayHours() {
  const calm = useReducedMotion()
  const [at, setAt] = React.useState(3)
  const day = days[at]
  const place = (hour: number) => `${((hour - first) / (last - first)) * 100}%`

  return (
    <section aria-label="Holiday opening hours" className="w-full border-b bg-background text-foreground">
      <div className="mx-auto grid max-w-7xl gap-x-10 gap-y-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] lg:px-8 lg:py-7">
        <div className="grid grid-cols-[1fr_auto] gap-x-5 lg:grid-cols-1 lg:grid-rows-[1fr_auto]">
          {/* Sample photo. Put your own in its place. */}
          <img src={samplePhoto("bread")} alt="Half a sourdough loaf on brown paper" className="h-full max-h-40 w-28 object-cover object-[50%_60%] max-lg:order-last sm:w-44 lg:max-h-36 lg:w-full" />
          <div aria-live="polite" className="min-w-0 lg:pt-5">
            <h2 className="text-sm text-muted-foreground">Our hours over the holidays</h2>
            <p className="mt-2 font-medium">{day.date}</p>
            <p className="relative h-11 overflow-hidden font-heading text-3xl leading-11 font-semibold tracking-tight whitespace-nowrap tabular-nums sm:h-14 sm:text-5xl sm:leading-14">
              <AnimatePresence initial={false}>
                <motion.span
                  key={hoursOf(day)}
                  initial={{ y: calm ? 0 : "100%", opacity: calm ? 0 : 1 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: calm ? 0 : "-100%", opacity: calm ? 0 : 1 }}
                  transition={calm ? { duration: 0 } : { type: "spring", duration: 0.4, bounce: 0 }}
                  className="absolute inset-0"
                >
                  {hoursOf(day)}
                </motion.span>
              </AnimatePresence>
            </p>
            <p className="mt-1 min-h-10 text-sm text-pretty text-muted-foreground">{day.note}</p>
          </div>
        </div>

        <fieldset className="min-w-0">
          <legend className="sr-only">Pick a day</legend>
          <div className="grid grid-cols-7 gap-px border bg-border md:grid-cols-[repeat(14,minmax(0,1fr))]">
            {days.map((item, index) => (
              <label
                key={item.date}
                onPointerEnter={(event) => event.pointerType === "mouse" && setAt(index)}
                className="relative flex h-32 cursor-pointer flex-col bg-background has-focus-visible:z-10 has-focus-visible:ring-3 has-focus-visible:ring-ring md:h-60"
              >
                <input type="radio" name="holiday-day" className="sr-only" aria-label={`${item.date}: ${hoursOf(item)}`} checked={index === at} onChange={() => setAt(index)} />
                <span className={cn("flex h-11 flex-col justify-center border-b px-1.5 text-xs leading-4 transition-colors sm:px-2", index === at && "bg-foreground text-background")}>
                  <span className={cn(index !== at && "text-muted-foreground")}>{item.weekday}</span>
                  <span className="font-semibold tabular-nums">{item.day}</span>
                </span>
                <span aria-hidden className="relative m-1 flex-1 sm:m-1.5">
                  {item.from === undefined || item.to === undefined ? (
                    <Pattern variant="diagonal" size={6} className="text-foreground/25" />
                  ) : (
                    <motion.span
                      initial={calm ? false : { scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.025, ease: [0.2, 0, 0, 1] }}
                      style={{ top: place(item.from), bottom: `calc(100% - ${place(item.to)})` }}
                      className={cn("absolute inset-x-0 origin-top transition-colors", index === at ? "bg-brand" : item.special ? "bg-foreground/70" : "bg-foreground/20")}
                    />
                  )}
                </span>
              </label>
            ))}
          </div>
          <div aria-hidden className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><span className="size-2.5 bg-foreground/20" />Usual hours</span>
            <span className="flex items-center gap-1.5"><span className="size-2.5 bg-foreground/70" />Holiday hours</span>
            <span className="flex items-center gap-1.5"><span className="relative size-2.5 overflow-hidden border"><Pattern variant="diagonal" size={4} className="text-foreground/50" /></span>Closed</span>
            <span className="ml-auto max-sm:hidden">From the top: 6 in the morning to 8 in the evening</span>
          </div>
        </fieldset>
      </div>
    </section>
  )
}
