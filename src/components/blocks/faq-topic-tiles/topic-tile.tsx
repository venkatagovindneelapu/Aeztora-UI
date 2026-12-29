"use client"

import * as React from "react"
import { ArrowUpRightIcon, PlusIcon } from "lucide-react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

import type { Topic } from "./data"

const spring = { type: "spring", stiffness: 300, damping: 34 } as const

/** A closed tile: the name, how many questions wait inside and a way in. */
export function ClosedTile({ topic, wide, calm, onOpen }: { topic: Topic; wide: boolean; calm: boolean; onOpen: () => void }) {
  return (
    <motion.li layout={!calm} transition={spring} className={cn("bg-muted", wide && "sm:col-span-2")}>
      <button
        type="button"
        aria-expanded={false}
        onClick={onOpen}
        className="group flex size-full min-h-32 cursor-pointer flex-col justify-between gap-4 p-4 text-left outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:ring-inset sm:min-h-44 sm:p-5"
      >
        <motion.span layout={calm ? false : "position"} transition={spring} className="flex w-full items-start justify-between">
          <topic.icon aria-hidden className="size-6 text-muted-foreground transition-colors group-hover:text-foreground" strokeWidth={1.5} />
          <ArrowUpRightIcon aria-hidden className="size-4 text-muted-foreground transition-[translate,color] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none" />
        </motion.span>
        <motion.span layout={calm ? false : "position"} transition={spring} className="block">
          <span className="block font-heading text-2xl font-semibold tracking-tight">{topic.name}</span>
          <span className="mt-1 flex justify-between gap-3 text-sm text-muted-foreground">
            <span>{topic.note}</span>
            <span className="tabular-nums">{topic.items.length}</span>
          </span>
        </motion.span>
      </button>
    </motion.li>
  )
}

/** The open tile, large and in ink, with its questions. The first one is already answered. */
export function OpenTile({ topic, side, calm }: { topic: Topic; side: "left" | "right"; calm: boolean }) {
  const [open, setOpen] = React.useState(0)
  const id = React.useId()
  return (
    <motion.li
      layout={!calm}
      transition={spring}
      className={cn("relative z-1 bg-foreground text-background sm:col-span-2 lg:row-span-3 lg:row-start-1", side === "left" ? "lg:col-start-1" : "lg:col-start-3")}
    >
      <motion.div
        layout={calm ? false : "position"}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ...spring, opacity: { duration: calm ? 0 : 0.25, delay: calm ? 0 : 0.08 } }}
        className="flex h-full min-h-[31rem] flex-col p-5 sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-heading text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">{topic.name}</h3>
          <topic.icon aria-hidden className="size-8 shrink-0 sm:size-10" strokeWidth={1.25} />
        </div>
        <p className="mt-2 text-background/70">{topic.note}</p>
        <ul className="mt-auto pt-10">
          {topic.items.map((item, index) => {
            const isOpen = open === index
            return (
              <li key={item.question} className="border-t border-background/20">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-${index}`}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 py-3 text-left text-base font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring sm:text-lg"
                >
                  {item.question}
                  <PlusIcon aria-hidden className={cn("size-4 shrink-0 transition-[rotate] duration-250 motion-reduce:transition-none", isOpen && "rotate-45")} />
                </button>
                <div
                  id={`${id}-${index}`}
                  inert={!isOpen}
                  className={cn("grid transition-[grid-template-rows] duration-250 ease-out motion-reduce:transition-none", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                >
                  <p className={cn("min-h-0 max-w-prose overflow-hidden text-[0.9375rem]/6 text-pretty text-background/75 transition-opacity duration-250", !isOpen && "opacity-0")}>
                    <span className="block pb-5">{item.answer}</span>
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </motion.div>
    </motion.li>
  )
}
