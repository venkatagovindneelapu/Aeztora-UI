"use client"

import * as React from "react"
import { MinusIcon, PlusIcon } from "lucide-react"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { answers, readingTime } from "./data"
import { useReading } from "./use-reading"

const ids = answers.map((item) => item.id)
const time = (seconds: number) => (seconds < 60 ? `${seconds} seconds` : `${Math.floor(seconds / 60)} min ${String(seconds % 60).padStart(2, "0")}`)

/** Six answers set large. A switch turns the short version into the whole story. */
export function FaqShortLong() {
  const [open, setOpen] = React.useState<string[]>(["sofa"])
  const reading = useReading(ids)
  const calm = useReducedMotion()
  const whole = open.length === answers.length
  const mode = whole ? "whole" : open.length === 0 ? "short" : ""

  return (
    <section aria-labelledby="short-long-title" className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-10 px-4 sm:px-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:px-8 xl:gap-x-24">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 id="short-long-title" className="font-heading text-3xl/9 font-semibold tracking-tight text-balance">
            Living with a retired greyhound
          </h2>
          <p className="mt-2 text-sm text-pretty text-muted-foreground">Asked at the kennels of Second Lap, answered by the people who clean them.</p>

          <SegmentedControl
            aria-label="Length of the answers"
            fullWidth
            size="lg"
            className="mt-6"
            value={mode}
            onValueChange={(value) => setOpen(value === "whole" ? ids : [])}
          >
            <SegmentedControlItem value="short">Short answers</SegmentedControlItem>
            <SegmentedControlItem value="whole">Whole story</SegmentedControlItem>
          </SegmentedControl>
          <p className="mt-2.5 flex justify-between text-sm text-muted-foreground tabular-nums">
            <span>{time(readingTime(false))}</span>
            <span>{time(readingTime(true))}</span>
          </p>

          <nav aria-label="Questions" className="mt-8 hidden border-l lg:block">
            <ul>
              {answers.map((item) => (
                <li key={item.id} className="relative">
                  {reading === item.id && (
                    <motion.span
                      layoutId={calm ? undefined : "short-long-mark"}
                      aria-hidden
                      transition={{ type: "spring", stiffness: 420, damping: 38 }}
                      className="absolute inset-y-1 -left-px w-0.5 bg-foreground"
                    />
                  )}
                  <a
                    href={`#${item.id}`}
                    aria-current={reading === item.id ? "location" : undefined}
                    className={cn(
                      "block py-1.5 pl-4 text-sm/5 outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
                      reading === item.id ? "font-medium text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {item.question}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="border-t">
          {answers.map((item) => {
            const isOpen = open.includes(item.id)
            return (
              <article key={item.id} id={item.id} className="grid scroll-mt-20 gap-x-8 border-b py-8 sm:py-10 md:grid-cols-[minmax(0,1fr)_auto]">
                <div className="min-w-0">
                  <h3 className="text-base font-medium text-muted-foreground">{item.question}</h3>
                  <p className="mt-3 font-heading text-[1.75rem]/[1.15] font-semibold tracking-[-0.025em] text-balance sm:text-[2.5rem]/[1.12]">{item.short}</p>
                </div>
                <Button
                  variant="outline"
                  className="mt-5 w-fit md:mt-9"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-long`}
                  onClick={() => setOpen((now) => (isOpen ? now.filter((id) => id !== item.id) : [...now, item.id]))}
                >
                  {isOpen ? <MinusIcon /> : <PlusIcon />}
                  {isOpen ? "Less" : "More"}
                  <span className="sr-only"> about: {item.question}</span>
                </Button>
                <div
                  id={`${item.id}-long`}
                  inert={!isOpen}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none md:col-start-1",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div
                      className={cn(
                        "grid max-w-prose gap-4 pt-5 text-[1.0625rem]/7 text-pretty text-muted-foreground transition-[opacity,translate] duration-300 motion-reduce:transition-none",
                        isOpen ? "delay-100" : "-translate-y-2 opacity-0"
                      )}
                    >
                      {item.long.map((text) => (
                        <p key={text}>{text}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
