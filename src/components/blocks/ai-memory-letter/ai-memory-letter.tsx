"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { Undo2Icon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

import { letter, type Fact } from "./data"
import { FactNote } from "./fact-note"

const spring = { type: "spring", duration: 0.5, bounce: 0.1 } as const

function Phrase({ fact, open, leaving, onOpen }: { fact: Fact; open: boolean; leaving: boolean; onOpen: () => void }) {
  return (
    <span
      className={cn(
        "transition-opacity duration-500 motion-reduce:transition-none",
        leaving && "text-muted-foreground line-through decoration-2 opacity-40"
      )}
    >
      {fact.before}
      {/* A span, because a button does not break over two lines. */}
      <span
        role="button"
        tabIndex={0}
        aria-pressed={open}
        onClick={onOpen}
        onKeyDown={(event) => {
          if (event.key !== "Enter" && event.key !== " ") return
          event.preventDefault()
          onOpen()
        }}
        className={cn(
          "cursor-pointer box-decoration-clone text-foreground underline decoration-1 underline-offset-[0.22em] transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          fact.guess ? "decoration-warning decoration-dashed" : "decoration-foreground/40",
          open ? "bg-brand/20 decoration-brand" : "hover:bg-muted"
        )}
      >
        {fact.value}
      </span>
      {fact.after}{" "}
    </span>
  )
}

export function AiMemoryLetter() {
  const calm = useReducedMotion()
  const [pages, setPages] = React.useState(letter)
  const [open, setOpen] = React.useState<string | null>("sister")
  const [leaving, setLeaving] = React.useState<string | null>(null)
  const [before, setBefore] = React.useState<{ pages: typeof letter; words: string } | null>(null)
  const [learning, setLearning] = React.useState(true)

  const facts = pages.flatMap((page) => page.facts)
  const guesses = facts.filter((fact) => fact.guess).length

  const change = (id: string, next: Partial<Fact>) =>
    setPages(pages.map((page) => ({ ...page, facts: page.facts.map((fact) => (fact.id === id ? { ...fact, ...next } : fact)) })))

  function forget(fact: Fact) {
    setLeaving(fact.id)
    setTimeout(
      () => {
        setBefore({ pages, words: fact.value })
        setPages(pages.map((page) => ({ ...page, facts: page.facts.filter((item) => item.id !== fact.id) })))
        setLeaving(null)
        setOpen(null)
      },
      calm ? 0 : 600
    )
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-b pb-5">
        <h2 className="font-heading text-lg font-semibold">What I remember about you, Marit</h2>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {facts.length} things
          {guesses ? `, ${guesses} of them a guess` : ""}
        </p>
      </div>

      <div className="mt-10 space-y-10 sm:mt-14 lg:space-y-14">
        {pages
          .filter((page) => page.facts.length)
          .map((page) => {
            const fact = page.facts.find((item) => item.id === open)
            return (
              <motion.div
                key={page.topic}
                layout={calm ? false : "position"}
                transition={spring}
                className="grid gap-x-14 gap-y-5 lg:grid-cols-[minmax(0,1fr)_18rem]"
              >
                <p className="font-heading text-[1.7rem]/[1.35] font-medium tracking-tight text-pretty text-muted-foreground sm:text-4xl/[1.32]">
                  {page.facts.map((item) => (
                    <Phrase
                      key={item.id}
                      fact={item}
                      open={item.id === open}
                      leaving={item.id === leaving}
                      onOpen={() => setOpen(item.id === open ? null : item.id)}
                    />
                  ))}
                </p>
                <div className="relative lg:min-h-36">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {fact ? (
                      <motion.div
                        key={fact.id}
                        initial={calm ? false : { opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: calm ? 0 : -8 }}
                        transition={{ duration: 0.2 }}
                        className="border-l-2 border-brand pl-5"
                      >
                        <FactNote
                          fact={fact}
                          onSave={(value) => change(fact.id, { value, before: fact.sure ?? fact.before, guess: false, source: "You corrected it here", when: "Today" })}
                          onConfirm={() => change(fact.id, { before: fact.sure ?? fact.before, guess: false, source: "I guessed it, you said it is right", when: "Today" })}
                          onForget={() => forget(fact)}
                        />
                      </motion.div>
                    ) : (
                      <p key="topic" className="hidden border-l pl-5 text-sm text-muted-foreground lg:block">
                        {page.topic}
                      </p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )
          })}
        {facts.length ? null : <p className="font-heading text-4xl font-medium tracking-tight">I know nothing about you. Hello!</p>}
      </div>

      <div className="mt-12 flex min-h-12 flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t pt-5 text-sm">
        <label className="flex items-center gap-3">
          <Switch checked={learning} onCheckedChange={setLearning} />
          <span>{learning ? "I may learn new things" : "I learn nothing new for now"}</span>
        </label>
        <div role="status" className="flex min-h-8 items-center gap-3">
          {before ? (
            <>
              <span className="text-muted-foreground">
                Forgotten: <span className="text-foreground">{before.words}</span>
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setPages(before.pages)
                  setBefore(null)
                }}
              >
                <Undo2Icon data-icon="inline-start" />
                Undo
              </Button>
            </>
          ) : (
            <span className="text-muted-foreground">Press any underlined words</span>
          )}
        </div>
      </div>
    </section>
  )
}
