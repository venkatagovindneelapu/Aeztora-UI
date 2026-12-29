"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { facePhoto, samplePhoto } from "@/lib/sample-photos"

import { questions, type Question } from "./data"

/** Follows the reading: the last question that has passed the upper third of the window. */
function useReading(ids: string[]) {
  const [current, setCurrent] = React.useState(ids[0])
  const list = ids.join(" ")
  React.useEffect(() => {
    const parts = list.split(" ").map((id) => document.getElementById(`interview-${id}`))
    const watcher = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id.replace("interview-", ""))),
      { rootMargin: "-25% 0px -65% 0px" }
    )
    parts.forEach((part) => part && watcher.observe(part))
    return () => watcher.disconnect()
  }, [list])
  return current
}

function Answer({ question, short, calm }: { question: Question; short: boolean; calm: boolean }) {
  return (
    <article id={`interview-${question.id}`} className="scroll-mt-24 border-t py-8 first:border-t-0 first:pt-0 sm:py-10">
      <h3 className="max-w-xl text-lg font-medium text-pretty text-muted-foreground">{question.ask}</h3>
      <p
        className={cn(
          "mt-4 tracking-tight",
          short ? "text-balance text-2xl leading-snug font-medium sm:text-4xl sm:leading-tight" : "text-pretty text-xl leading-relaxed sm:text-2xl sm:leading-relaxed"
        )}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {question.answer
            .filter((sentence) => !short || sentence.key)
            .map((sentence) => (
              <motion.span
                key={sentence.text}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: calm ? 0 : 0.35 }}
              >
                {sentence.key ? (
                  <mark className={cn("box-decoration-clone text-foreground transition-colors duration-300", short ? "bg-transparent" : "bg-brand/20 px-1")}>
                    {sentence.text}
                  </mark>
                ) : (
                  sentence.text
                )}{" "}
              </motion.span>
            ))}
        </AnimatePresence>
      </p>
    </article>
  )
}

export function StoryInterview() {
  const [length, setLength] = React.useState("whole")
  const calm = useReducedMotion()
  const current = useReading(questions.map((question) => question.id))

  return (
    <section
      aria-labelledby="story-interview-title"
      className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-x-20 gap-y-12 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-20 lg:self-start">
          {/* Sample photos. Put your own in their place. */}
          <div className="relative aspect-4/3 w-full max-w-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={samplePhoto("bread")} alt="A dark loaf cut open on baking paper" className="size-full border object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={facePhoto("Bronagh Keane")}
              alt="Bronagh Keane"
              className="absolute -bottom-6 left-4 size-28 border-4 border-background object-cover"
            />
          </div>
          <p className="mt-10 text-lg font-semibold tracking-tight">Bronagh Keane</p>
          <p className="text-sm text-muted-foreground">Keane&apos;s Bakery, Sligo. Nine people, two ovens, open since 1958.</p>
          <nav aria-label="Questions" className="mt-6 max-lg:hidden">
            <ul className="border-l">
              {questions.map((question) => (
                <li key={question.id}>
                  <a
                    href={`#interview-${question.id}`}
                    aria-current={current === question.id ? "true" : undefined}
                    className={cn(
                      "-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
                      current === question.id ? "border-brand font-medium text-foreground" : "border-transparent text-muted-foreground"
                    )}
                  >
                    {question.short}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div>
          <h2
            id="story-interview-title"
            className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
          >
            I was the one with the clipboard
          </h2>
          <div className="mt-6 mb-12 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mb-16">
            <SegmentedControl aria-label="Length" value={length} onValueChange={(value) => setLength(`${value}`)}>
              <SegmentedControlItem value="whole">Whole talk, 2 minutes</SegmentedControlItem>
              <SegmentedControlItem value="short">Only the marked lines</SegmentedControlItem>
            </SegmentedControl>
          </div>
          {questions.map((question) => (
            <Answer key={question.id} question={question} short={length === "short"} calm={calm} />
          ))}
          <p className="border-t pt-6 text-sm text-muted-foreground">
            Bronagh was asked by Imogen Lund of Crumb and was not paid. She read this before you did.
          </p>
        </div>
      </div>
    </section>
  )
}
