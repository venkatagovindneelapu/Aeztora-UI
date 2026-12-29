"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facePhoto } from "@/lib/sample-photos"
import { Button } from "@/components/ui/button"

import { initials, type Ask } from "./data"

/** Questions that wait for you, as a pile. Answer the top one and the next comes up. */
export function AskDeck({ asks, onAnswer }: { asks: Ask[]; onAnswer: (ask: Ask, yes: boolean) => void }) {
  const still = useReducedMotion()
  const [way, setWay] = React.useState(1)
  const [top, ...rest] = asks

  function answer(yes: boolean) {
    setWay(yes ? 1 : -1)
    onAnswer(top, yes)
  }

  return (
    <section aria-label="Waiting for your answer" className="dark text-foreground">
      <div className="relative grid pb-4">
        {rest.slice(0, 2).map((ask, index) => (
          <span
            key={ask.id}
            aria-hidden
            style={{ insetInline: `${(index + 1) * 12}px`, bottom: `${(1 - index) * 8}px`, zIndex: -index }}
            className="absolute h-16 rounded-xl border bg-card shadow-raised transition-[inset] duration-200 motion-reduce:transition-none"
          />
        ))}
        <AnimatePresence initial={false} mode="popLayout" custom={way}>
          {top ? (
            <motion.article
              key={top.id}
              custom={way}
              variants={{
                enter: { opacity: 0, y: still ? 0 : 14, scale: still ? 1 : 0.97 },
                rest: { opacity: 1, y: 0, x: 0, rotate: 0, scale: 1 },
                leave: (side: number) =>
                  still ? { opacity: 0 } : { opacity: 0, x: side * 120, rotate: side * 5 },
              }}
              initial="enter"
              animate="rest"
              exit="leave"
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative z-1 rounded-xl border bg-background p-4 text-sm shadow-floating sm:p-5"
            >
              <header className="flex items-center gap-2.5">
                <Avatar>
                  <AvatarImage src={facePhoto(top.who)} alt="" />
                  <AvatarFallback>{initials(top.who)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate font-medium">{top.who}</p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {top.role}, {top.waiting}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">1 of {asks.length}</span>
              </header>
              <h2 className="mt-5 text-xl leading-snug font-semibold tracking-tight text-balance">{top.title}</h2>
              <p className="mt-2 leading-relaxed text-pretty text-muted-foreground">{top.note}</p>
              <dl className="mt-4 divide-y border-y">
                {top.facts.map(([term, detail]) => (
                  <div key={term} className="flex h-9 items-center justify-between gap-4">
                    <dt className="text-muted-foreground">{term}</dt>
                    <dd className="font-medium tabular-nums">{detail}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
                <Button size="lg" onClick={() => answer(true)}>
                  {top.yes}
                </Button>
                <Button size="lg" variant="outline" onClick={() => answer(false)}>
                  {top.no}
                </Button>
              </div>
            </motion.article>
          ) : (
            <motion.div
              key="done"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3 rounded-xl border bg-background p-5 text-sm shadow-floating"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-foreground text-background">
                <CheckIcon className="size-4" />
              </span>
              <div>
                <p className="font-medium">Nobody is waiting for you</p>
                <p className="text-muted-foreground">New questions land here first.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
