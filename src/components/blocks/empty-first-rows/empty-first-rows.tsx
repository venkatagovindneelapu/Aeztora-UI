"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { CheckIcon, ClipboardPasteIcon, CornerDownLeftIcon, ListIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { DotField } from "@/components/ui/dot-field"

import { empty, ghosts, samples, type Draft, type Loan } from "./data"
import { PasteBox } from "./paste-box"

const columns: { key: keyof Draft; name: string }[] = [
  { key: "tool", name: "Tool" },
  { key: "who", name: "Who has it" },
  { key: "back", name: "Back by" },
]
const grid = "grid grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)_minmax(0,0.8fr)_2.75rem] sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1.3fr)_minmax(0,1fr)_7rem]"

export function EmptyFirstRows() {
  const calm = useReducedMotion()
  const [loans, setLoans] = React.useState<Loan[]>([])
  const [draft, setDraft] = React.useState<Draft>(empty)
  const [paste, setPaste] = React.useState(false)
  const next = React.useRef(1)
  const first = React.useRef<HTMLInputElement>(null)
  const blank = loans.length === 0
  const ready = !!draft.tool.trim() && !!draft.who.trim()
  const ghostRows = ghosts.slice(Math.min(loans.length + 1, ghosts.length))

  function add(rows: Draft[]) {
    setLoans([...loans, ...rows.map((row) => ({ ...row, id: next.current++ }))])
    setPaste(false)
  }

  return (
    <section className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="relative">
        {blank ? <DotField react="pull" gap={26} className="absolute inset-0" /> : null}
        <div className="relative pb-10 sm:pb-14">
          <p className="text-sm text-muted-foreground">Tool library, Birch Street</p>
          <h2 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl" aria-live="polite">
            {blank ? "What did you lend out today?" : loans.length === 1 ? "One tool is out" : `${loans.length} tools are out`}
          </h2>
          <p className="mt-4 text-muted-foreground">{blank ? "Type the first one in the row below. The table grows from there." : "Press the tick when a tool comes back."}</p>
        </div>
      </div>

      <div className="relative border bg-card shadow-raised">
        <div className={cn(grid, "border-b text-sm text-muted-foreground")}>
          {columns.map((column) => (
            <span key={column.key} className="px-3 py-2.5 sm:px-4">
              {column.name}
            </span>
          ))}
          <span />
        </div>

        <ul>
          <AnimatePresence initial={false}>
            {loans.map((loan, index) => (
              <motion.li key={loan.id} layout={calm ? false : "position"} initial={calm ? false : { opacity: 0.2, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: calm ? 0 : 40, transition: { duration: calm ? 0 : 0.18 } }} transition={{ type: "spring", stiffness: 360, damping: 34, delay: loans.length > 3 ? (index % 4) * 0.05 : 0 }} className={cn(grid, "items-center border-b text-sm")}>
                <span className="truncate px-3 py-3.5 font-medium sm:px-4">{loan.tool}</span>
                <span className="truncate px-3 sm:px-4">{loan.who || <span className="text-warning">Nobody yet</span>}</span>
                <span className="truncate px-3 text-muted-foreground sm:px-4">{loan.back || "Open"}</span>
                <span className="flex justify-end pr-1.5 sm:pr-3">
                  <Button variant="outline" className="max-sm:w-8 max-sm:px-0" aria-label={`${loan.tool} is back`} onClick={() => setLoans(loans.filter((other) => other.id !== loan.id))}>
                    <CheckIcon data-icon="inline-start" />
                    <span className="max-sm:hidden">Is back</span>
                  </Button>
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <form
          className={cn(grid, "relative z-1 items-stretch bg-background outline-2 -outline-offset-1 outline-brand")}
          onSubmit={(event) => {
            event.preventDefault()
            if (!ready) return
            add([draft])
            setDraft(empty)
            first.current?.focus()
          }}
        >
          {columns.map((column, index) => (
            <input
              key={column.key}
              ref={index === 0 ? first : undefined}
              aria-label={column.name}
              autoComplete="off"
              value={draft[column.key]}
              placeholder={ghosts[Math.min(loans.length, ghosts.length - 1)][column.key]}
              onChange={(event) => setDraft({ ...draft, [column.key]: event.target.value })}
              className="h-14 min-w-0 border-r bg-transparent px-3 text-base text-ellipsis caret-brand outline-none placeholder:text-muted-foreground/70 focus:bg-brand/8 sm:px-4"
            />
          ))}
          <span className="flex items-center justify-end pr-1.5 sm:pr-3">
            <Button type="submit" disabled={!ready} aria-label="Add this row" className="max-sm:w-8 max-sm:px-0">
              <span className="max-sm:hidden">Add</span>
              <CornerDownLeftIcon data-icon="inline-end" />
            </Button>
          </span>
        </form>

        {/* The rows that could be here. They leave one by one as real ones arrive. */}
        <ul aria-hidden className="select-none">
          {ghostRows.map((ghost, index) => (
            <li key={ghost.tool} className={cn(grid, "h-13 items-center border-b border-dashed text-sm text-muted-foreground last:border-b-0")} style={{ opacity: 0.6 - index * 0.13 }}>
              <span className="truncate px-3 sm:px-4">{ghost.tool}</span>
              <span className="truncate px-3 sm:px-4">{ghost.who}</span>
              <span className="truncate px-3 sm:px-4">{ghost.back}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5">
        {paste ? (
          <PasteBox onAdd={add} onClose={() => setPaste(false)} />
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="lg" onClick={() => setPaste(true)}>
              <ClipboardPasteIcon data-icon="inline-start" />
              Paste a list you have
            </Button>
            {blank ? (
              <Button variant="ghost" size="lg" onClick={() => add(samples)}>
                <ListIcon data-icon="inline-start" />
                Fill it with samples
              </Button>
            ) : (
              <Button variant="ghost" size="lg" onClick={() => setLoans([])}>
                Empty the table
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
