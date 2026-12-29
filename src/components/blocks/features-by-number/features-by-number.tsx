"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { figures } from "./data"

const travel = { type: "spring", stiffness: 210, damping: 30 } as const

/** Digits come up from below one after another, like the drum of a counter. */
function Digits({ number, calm }: { number: string; calm: boolean }) {
  return (
    <span className="flex overflow-hidden pr-[0.07em]">
      {[...number].map((digit, index) => (
        <motion.span
          key={index}
          initial={calm ? false : { y: "105%" }}
          animate={{ y: 0 }}
          transition={{ ...travel, delay: index * 0.06 }}
          className="-mx-[0.02em] block"
        >
          {digit}
        </motion.span>
      ))}
    </span>
  )
}

export function FeaturesByNumber() {
  const [open, setOpen] = React.useState(figures[0].id)
  const calm = useReducedMotion()
  const now = figures.find((figure) => figure.id === open)!

  return (
    <section className="@container mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <Tabs value={open} onValueChange={(value) => setOpen(value as string)} className="gap-0">
        <h2 className="max-w-xl text-lg text-pretty text-muted-foreground">Halden is a lantern for people who sleep outside. These are the five numbers we worked on for three years.</h2>

        {/* The number keeps its own width. The photo takes what is left. */}
        <div aria-hidden className="mt-8 flex gap-[2.5cqw] max-sm:flex-col sm:h-[34cqw]">
          <div className="shrink-0 font-heading text-[62cqw] leading-[0.76] font-semibold tracking-[-0.06em] tabular-nums sm:text-[45cqw]">
            <Digits key={open} number={now.number} calm={calm} />
          </div>
          <motion.div layout={!calm} transition={travel} className="relative min-w-0 overflow-hidden rounded-xl bg-muted max-sm:aspect-[3/2] sm:flex-1">
            <AnimatePresence initial={false}>
              <motion.img
                key={open}
                src={now.photo}
                alt=""
                initial={calm ? false : { opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute inset-0 size-full object-cover"
              />
            </AnimatePresence>
          </motion.div>
        </div>

        {figures.map((figure) => (
          <TabsContent key={figure.id} value={figure.id} className="mt-8 grid gap-x-12 gap-y-3 sm:grid-cols-2">
            <h3 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{figure.title}</h3>
            <p className="max-w-md text-lg leading-7 text-pretty text-muted-foreground">{figure.text}</p>
          </TabsContent>
        ))}

        <TabsList variant="line" aria-label="Five numbers" className="mt-10 grid h-auto! w-full grid-cols-5 gap-0 border-t p-0">
          {figures.map((figure) => (
            <TabsTrigger key={figure.id} value={figure.id} className="h-auto flex-col items-start gap-0 rounded-none px-0 py-3 sm:flex-row sm:items-baseline sm:justify-start sm:gap-2">
              <span className="font-heading text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">{figure.number}</span>
              <span className="text-xs sm:text-sm">{figure.unit}</span>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </section>
  )
}
