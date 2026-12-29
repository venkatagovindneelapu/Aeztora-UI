"use client"

import * as React from "react"
import { ArrowRightIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { columns, questions } from "./data"
import { OrielMark } from "./oriel-mark"

export function FooterAsk() {
  const [open, setOpen] = React.useState("wrong")
  const calm = useReducedMotion()
  const question = questions.find((item) => item.id === open) ?? questions[0]

  return (
    <footer className="mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 sm:pt-24 lg:px-8">
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Ask the small print</h2>

      <div className="mt-8 grid border-y lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div role="group" aria-label="Common questions" className="lg:border-r">
          {questions.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === open}
              aria-controls="footer-answer"
              onClick={() => setOpen(item.id)}
              className="group relative flex w-full items-center gap-3 border-b py-3.5 pr-4 text-left text-base text-muted-foreground transition-colors outline-none last:border-b-0 hover:text-foreground focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:text-foreground max-lg:last:border-b sm:text-lg"
            >
              <span className="flex-1 transition-transform duration-200 group-aria-pressed:translate-x-4 motion-reduce:transition-none">{item.ask}</span>
              {item.id === open && <motion.span aria-hidden layoutId={calm ? undefined : "footer-ask-mark"} className="absolute left-0 h-5 w-1 rounded-full bg-brand" />}
              <ArrowRightIcon aria-hidden className="size-4 opacity-0 transition-opacity group-hover:opacity-100 group-aria-pressed:text-brand group-aria-pressed:opacity-100" />
            </button>
          ))}
        </div>

        <div id="footer-answer" aria-live="polite" className="flex min-h-64 items-center py-8 lg:pl-12">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={question.id} initial={calm ? false : { opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.25 }}>
              <p className="max-w-xl font-heading text-xl leading-8 text-pretty sm:text-2xl sm:leading-9">{question.answer}</p>
              <a href={question.link.href} className="mt-5 inline-flex min-h-8 items-center gap-1.5 rounded-md text-sm font-medium text-brand underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
                {question.link.text}
                <ArrowRightIcon aria-hidden className="size-4" />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap justify-between gap-x-16 gap-y-8">
        <div>
          <a href="#start" className="inline-flex items-center gap-2 rounded-md font-heading text-lg font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
            <OrielMark className="size-6 text-brand" />
            Oriel
          </a>
          <p className="mt-3 max-w-56 text-sm text-muted-foreground">An assistant that shows where it looked.</p>
        </div>
        <div className="flex gap-12 sm:gap-20">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-sm font-medium">{column.title}</h3>
              <ul className="mt-2">
                {column.links.map(([text, href]) => (
                  <li key={text}>
                    <a href={href} className="inline-flex min-h-8 items-center rounded-md text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-sm text-muted-foreground">
        <p>© 2026 Oriel Assistants, Porto</p>
        <p className="flex items-center gap-2">
          <span aria-hidden className="size-2 rounded-full bg-success" />
          Everything is running
        </p>
      </div>
    </footer>
  )
}
