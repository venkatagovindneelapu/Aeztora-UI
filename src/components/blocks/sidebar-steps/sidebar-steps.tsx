"use client"

import * as React from "react"
import { ArrowRightIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { Button } from "@/components/ui/button"
import { doneOf, empty, money, profitOf, steps, type StepId } from "./data"
import { StepNav } from "./step-nav"
import { BankPage, ReceiptsPage, SignPage, TaxPage, ThingsPage } from "./step-pages"

const pages = { bank: BankPage, receipts: ReceiptsPage, things: ThingsPage, tax: TaxPage, sign: SignPage }

export function SidebarSteps({ current = "bank" }: { current?: string }) {
  const calm = useReducedMotion()
  const [open, setOpen] = React.useState<StepId>(current as StepId)
  const [answers, setAnswers] = React.useState({ ...empty, payments: { p1: "Material" } as Record<string, string> })
  const main = React.useRef<HTMLElement>(null)

  const done = doneOf(answers)
  // Everything up to the first unfinished step can be opened.
  const first = steps.findIndex((step) => done[step.id] < 1)
  const reach = first < 0 ? steps.length - 1 : first
  const place = Math.min(steps.findIndex((step) => step.id === open), reach)
  const step = steps[place]
  const Page = pages[step.id]
  const next = steps[place + 1]
  const profit = profitOf(answers)

  function show(id: StepId) {
    setOpen(id)
    main.current?.scrollTo({ top: 0 })
  }

  return (
    <div className="flex h-svh min-h-160 overflow-hidden bg-background text-foreground max-md:flex-col">
      <StepNav open={step.id} done={done} reach={reach} onOpen={show} />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <main ref={main} className="min-h-0 flex-1 overflow-y-auto">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step.id}
              initial={calm ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="mx-auto max-w-4xl px-4 py-8 sm:px-10 sm:py-14"
            >
              <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{step.name}</h1>
              <p className="mt-3 max-w-lg text-pretty text-muted-foreground">{step.note}</p>
              <div className="mt-8 sm:mt-10">
                <Page answers={answers} onAnswers={(all) => setAnswers(all)} />
              </div>
            </motion.div>
          </AnimatePresence>
        </main>
        <footer className="flex min-h-16 shrink-0 items-center gap-4 border-t px-4 text-sm sm:px-10">
          <p aria-live="polite" className="leading-tight">
            <span className="block text-muted-foreground">Profit so far</span>
            <span className="text-base font-semibold tabular-nums">{money(profit)}</span>
          </p>
          {next ? (
            <Button size="lg" className="ml-auto" disabled={done[step.id] < 1} onClick={() => show(next.id)}>
              Next: {next.name.toLowerCase()}
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          ) : null}
        </footer>
      </div>
    </div>
  )
}
