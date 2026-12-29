"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import type { PieceId, Priced } from "./data"

const looks: Record<PieceId, string> = {
  rules: "bg-foreground/30",
  files: "bg-foreground/55",
  history: "bg-foreground/80",
  question: "bg-foreground",
  thinking: "bg-brand/70",
  answer: "bg-brand",
}

/** One answer as a tape. The length is the price, the outline behind it is the price before you saved. */
export function PriceTape({ list, full, picked, onPick }: { list: Priced[]; full: number; picked: PieceId; onPick: (id: PieceId) => void }) {
  const calm = useReducedMotion()
  const total = list.reduce((all, item) => all + item.cost, 0)
  const saved = 1 - total / full

  return (
    <div>
      <div className="relative h-24 border border-dashed border-foreground/25 sm:h-32">
        <div className="absolute inset-y-0 left-0 flex w-full gap-px">
          {list.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              layout={!calm}
              transition={{ type: "spring", duration: 0.6, bounce: 0.12 }}
              aria-pressed={picked === item.id}
              aria-label={`${item.name}, ${Math.round((item.cost / total) * 100)}% of the price`}
              onClick={() => onPick(item.id)}
              style={{ width: `${(item.cost / full) * 100}%` }}
              className={cn(
                "relative h-full min-w-1 shrink-0 outline-none after:absolute after:inset-x-0 after:-bottom-2.5 after:h-1 focus-visible:z-1 focus-visible:ring-3 focus-visible:ring-ring",
                looks[item.id],
                picked === item.id ? "after:bg-foreground" : "hover:after:bg-foreground/30"
              )}
            />
          ))}
        </div>
        {saved > 0.12 ? (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground tabular-nums sm:right-5 sm:text-base">
            {Math.round(saved * 100)}% saved
          </span>
        ) : null}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-px bg-border ring-1 ring-border sm:grid-cols-3 lg:grid-cols-6">
        {list.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={picked === item.id}
            onClick={() => onPick(item.id)}
            className={cn(
              "flex flex-col gap-1 p-3 text-left text-sm outline-none focus-visible:z-1 focus-visible:ring-3 focus-visible:ring-ring/50",
              picked === item.id ? "bg-muted" : "bg-background hover:bg-muted/50"
            )}
          >
            <span className="flex items-center gap-2 font-medium">
              <span aria-hidden className={cn("size-2.5 shrink-0", looks[item.id])} />
              {item.name}
            </span>
            <span className="text-muted-foreground tabular-nums">{item.tokens.toLocaleString("en-US")} tokens</span>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 min-h-10 text-sm text-muted-foreground sm:min-h-5">
        {list.find((item) => item.id === picked)?.about}
      </p>
    </div>
  )
}
