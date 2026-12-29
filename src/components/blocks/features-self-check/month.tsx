"use client"

import { motion } from "motion/react"

import { cn } from "@/lib/utils"
import { NumberTicker } from "@/components/ui/number-ticker"
import { euro, lines, odd, type Answer } from "./data"

/** The payment without a bill. It keeps its layout id, so it travels to the line you choose. */
function Slip({ calm, at, className }: { calm: boolean; at: string; className?: string }) {
  return (
    <motion.p layoutId={calm ? undefined : "self-check-slip"} layoutDependency={at} transition={{ type: "spring", stiffness: 210, damping: 26 }} className={cn("flex justify-between gap-4 bg-warning/15 px-2.5 py-1.5 text-sm ring-1 ring-warning/40 ring-inset", className)}>
      <span>{odd.name}</span>
      <span className="tabular-nums">{euro(odd.amount)}</span>
    </motion.p>
  )
}

/** The books of the month, filling up while the list on the left is worked through. */
export function Month({ done, answer, finished, calm }: { done: number; answer: Answer | null; finished: boolean; calm: boolean }) {
  const amounts = lines.map((line) => ({ ...line, known: done >= line.after, amount: line.amount - (answer?.line === line.id ? odd.amount : 0) }))
  const profit = amounts.reduce((sum, line) => sum + (line.known ? line.amount : 0), 0)

  return (
    <div className="rounded-xl bg-card shadow-floating ring-1 ring-foreground/10">
      <div className="p-5 pb-4">
        <p className="text-sm text-muted-foreground">{finished ? "February made" : "February so far"}</p>
        <p className="mt-1 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          <NumberTicker value={profit} format={{ style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 }} />
        </p>
      </div>
      <ul className="border-t px-5">
        {amounts.map((line) => (
          <li key={line.id} className="border-b py-3 last:border-b-0">
            <p className="flex justify-between gap-4 text-sm">
              <span className={cn(!line.known && "text-muted-foreground")}>{line.name}</span>
              <span className={cn("font-medium tabular-nums", !line.known && "text-muted-foreground")}>{line.known ? euro(line.amount) : "Not yet"}</span>
            </p>
            <span aria-hidden className="mt-2 block h-1.5 bg-foreground/8">
              <span
                style={{ transform: `scaleX(${line.known ? Math.abs(line.amount) / lines[0].amount : 0})` }}
                className={cn("block h-full origin-left transition-transform duration-700 ease-out motion-reduce:transition-none", line.amount > 0 ? "bg-success" : "bg-foreground/55")}
              />
            </span>
            {answer?.line === line.id && <Slip calm={calm} at={line.id} className="mt-2.5" />}
          </li>
        ))}
      </ul>
      <div className="min-h-25 border-t border-dashed p-5">
        <p className="text-sm text-muted-foreground">{answer?.line ? "Nothing left without a place" : answer ? "Left out of the books" : "Without a place"}</p>
        {!answer?.line && done > 0 && <Slip calm={calm} at="loose" className={cn("mt-2.5", answer && "opacity-60")} />}
      </div>
    </div>
  )
}
