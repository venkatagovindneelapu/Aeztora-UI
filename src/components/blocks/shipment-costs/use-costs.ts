"use client"

import * as React from "react"

import { costs, price, type Cost } from "./data"

export interface Row extends Cost {
  /** What the difference does to what is left over. */
  effect: number
  /** The bar of this row, from and to, in euros left over. */
  from: number
  to: number
}

/** Adds the costs up from top to bottom. Every row starts where the one above it ended. */
export function useCosts() {
  const [list, setList] = React.useState(costs)
  const planned = price - list.reduce((sum, cost) => sum + cost.quoted, 0)

  const rows: Row[] = []
  let left = planned
  for (const cost of list) {
    const over = cost.actual - cost.quoted
    const effect = over > 0 && cost.payer === "customer" ? 0 : -over
    rows.push({ ...cost, effect, from: left, to: left + effect })
    left += effect
  }

  const charged = list.reduce((sum, cost) => sum + (cost.payer === "customer" ? Math.max(0, cost.actual - cost.quoted) : 0), 0)
  const all = rows.flatMap((row) => [row.from, row.to, row.payer === "customer" ? row.from - Math.max(0, row.actual - row.quoted) : row.from])
  const low = Math.min(...all)
  const high = Math.max(...all)
  const room = Math.max(60, (high - low) * 0.08)

  return {
    rows,
    planned,
    left,
    charged,
    invoice: price + charged,
    quoted: list.reduce((sum, cost) => sum + cost.quoted, 0),
    actual: list.reduce((sum, cost) => sum + cost.actual, 0),
    scale: { from: low - room, to: high + room },
    isChanged: list !== costs,
    change: (id: string, next: Partial<Cost>) => setList((now) => now.map((cost) => (cost.id === id ? { ...cost, ...next } : cost))),
    reset: () => setList(costs),
  }
}
