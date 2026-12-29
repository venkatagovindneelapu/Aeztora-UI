"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { TOPICS, type Topic } from "./data"

/** Scores are close together, so the bar starts at four stars and shows the last bit. */
const share = (score: number) => Math.max(0.04, score - 4)

export function TopicList({ value, onValueChange }: { value: Topic | null; onValueChange: (topic: Topic | null) => void }) {
  const calm = useReducedMotion()
  return (
    <ul className="mt-5 divide-y border-y">
      {TOPICS.map((topic, index) => {
        const chosen = topic.id === value
        return (
          <li key={topic.id}>
            <button
              type="button"
              aria-pressed={chosen}
              onClick={() => onValueChange(chosen ? null : topic.id)}
              className="group relative grid w-full grid-cols-[minmax(0,1fr)_5rem_2.5rem] items-center gap-4 py-3 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className={cn("flex items-center gap-2 transition-[translate,color] duration-200 motion-reduce:transition-none", chosen ? "font-semibold text-brand motion-safe:translate-x-2" : "group-hover:text-brand")}>
                {topic.name}
              </span>
              <span aria-hidden className="h-1 overflow-hidden rounded-full bg-muted">
                <motion.span
                  initial={calm ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: calm ? 0 : 0.6, delay: calm ? 0 : index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  style={{ width: `${(share(topic.score) * 100).toFixed(0)}%` }}
                  className={cn("block h-full origin-left rounded-full transition-colors", chosen ? "bg-brand" : "bg-foreground/60")}
                />
              </span>
              <span className="text-right text-sm font-medium tabular-nums">{topic.score.toFixed(2)}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
