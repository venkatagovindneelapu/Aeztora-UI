"use client"

import * as React from "react"
import { StarIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"

import { REVIEWS, TOPICS, type Topic } from "./data"
import { ReviewCard } from "./review-card"
import { TopicList } from "./topic-list"

/** Ask about one thing. Only the people who said something about it stay, with their words marked. */
export function StayReviewsTopics() {
  const calm = useReducedMotion()
  const [topic, setTopic] = React.useState<Topic | null>("view")
  const [all, setAll] = React.useState(false)
  const found = REVIEWS.filter((review) => !topic || review.text.some((piece) => piece.topic === topic))
  const shown = all || topic ? found : found.slice(0, 4)
  const chosen = TOPICS.find((item) => item.id === topic)

  return (
    <section className="w-full bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-x-16 gap-y-10 border-t py-12 sm:py-16 lg:grid-cols-[21rem_minmax(0,1fr)]">
          <div className="self-start lg:sticky lg:top-24">
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">What guests say about</h2>
            <TopicList value={topic} onValueChange={setTopic} />
            <p className="mt-5 flex items-center gap-2 text-sm">
              <StarIcon aria-hidden className="size-4 fill-current" />
              <span className="font-medium tabular-nums">4.93</span>
              <span className="text-muted-foreground">overall, from 186 stays</span>
            </p>
          </div>

          <div>
            <div className="flex min-h-9 flex-wrap items-center justify-between gap-3">
              <p aria-live="polite" className="text-sm text-muted-foreground tabular-nums">
                {chosen ? `${chosen.name}: ${chosen.said} guests wrote about it. The latest ${shown.length}.` : `The latest ${shown.length} of 186 reviews.`}
              </p>
              {topic && (
                <Button variant="outline" onClick={() => setTopic(null)}>
                  Show everything
                </Button>
              )}
            </div>
            <ul className="mt-2">
              <AnimatePresence initial={false} mode="popLayout">
                {shown.map((review) => (
                  <motion.li
                    key={review.name}
                    layout={calm ? false : "position"}
                    initial={{ opacity: 0, y: calm ? 0 : 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: calm ? 0 : 0.12 } }}
                    transition={{ duration: calm ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="border-t py-7 first:border-t-0 sm:py-8"
                  >
                    <ReviewCard review={review} topic={topic} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            {!topic && !all && (
              <Button variant="outline" size="lg" onClick={() => setAll(true)}>
                Show 2 more
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
