"use client"

import { motion } from "motion/react"
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"

import { nameOf } from "./data"

/** Your own order of the five choices. */
export function MyOrder({ order, onOrder }: { order: string[]; onOrder: (order: string[]) => void }) {
  const calm = useReducedMotion()
  function move(from: number, by: number) {
    const next = [...order]
    const [id] = next.splice(from, 1)
    next.splice(from + by, 0, id)
    onOrder(next)
  }
  return (
    <ol className="border bg-card shadow-raised">
      {order.map((id, i) => (
        <motion.li key={id} layout={!calm} transition={{ type: "spring", duration: 0.4, bounce: 0.15 }} className="flex items-center gap-3 border-b bg-card py-1.5 pr-1.5 pl-3.5 last:border-b-0">
          <span className="w-4 text-lg font-semibold tabular-nums">{i + 1}</span>
          <span className="min-w-0 flex-1 text-sm">{nameOf(id)}</span>
          <Button variant="ghost" size="icon" disabled={i === 0} aria-label={`${nameOf(id)}: up`} onClick={() => move(i, -1)}>
            <ArrowUpIcon />
          </Button>
          <Button variant="ghost" size="icon" disabled={i === order.length - 1} aria-label={`${nameOf(id)}: down`} onClick={() => move(i, 1)}>
            <ArrowDownIcon />
          </Button>
        </motion.li>
      ))}
    </ol>
  )
}
