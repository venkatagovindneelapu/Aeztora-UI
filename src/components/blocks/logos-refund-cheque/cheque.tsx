"use client"

import { AnimatePresence, motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { NumberTicker } from "@/components/ui/number-ticker"

import { FULL_DAYS, inWords } from "./refund"

const round = (value: number) => Math.round(value * 10) / 10

/** The fine waves behind the writing, as on real cheques. */
const waves = Array.from({ length: 26 }, (_, line) => {
  const points = Array.from({ length: 61 }, (_, step) => `${step * 20} ${round(12 + line * 20 + Math.sin(step * 0.42 + line * 0.55) * 13)}`)
  return `M${points.join("L")}`
}).join("")

export function Cheque({ name, amount, days }: { name: string; amount: number; days: number }) {
  const calm = useReducedMotion()
  const words = inWords(amount)
  const full = days <= FULL_DAYS

  return (
    <div className="relative overflow-hidden rounded-xl bg-[color-mix(in_oklab,var(--chart-3)_22%,var(--card))] p-5 text-card-foreground shadow-floating ring-1 ring-foreground/20 sm:p-8 lg:p-10">
      <svg aria-hidden viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full fill-none stroke-chart-3/35">
        <path d={waves} />
      </svg>

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <p className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">Carrow Beds</p>
          <p className="text-right text-sm">
            <span className="block text-muted-foreground">No. 0100</span>
            <span className="font-medium tabular-nums">Day {days}</span>
          </p>
        </div>

        <div className="mt-8 grid items-end gap-x-8 gap-y-6 sm:mt-12 md:grid-cols-[minmax(0,1fr)_auto]">
          <p className="min-w-0 border-b border-foreground/50 pb-1">
            <span className="text-sm text-muted-foreground">Pay to</span>
            <span className="block truncate font-serif text-2xl italic sm:text-4xl">{name.trim() || "You"}</span>
          </p>
          <p className="w-fit border-2 border-foreground bg-card/70 px-4 text-4xl font-semibold sm:text-6xl">
            <NumberTicker value={amount} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} />
          </p>
        </div>

        <p className="mt-6 flex min-h-18 items-end border-b border-foreground/50 pb-1 sm:min-h-14">
          <span className="font-serif text-xl leading-snug text-balance italic sm:text-3xl">
            {words[0].toUpperCase() + words.slice(1)} dollars
          </span>
        </p>

        <div className="mt-8 flex items-end justify-between gap-6 sm:mt-12">
          <p aria-hidden className="font-mono text-xs tracking-widest text-muted-foreground max-sm:hidden sm:text-sm">0100 : 20 36 41 : 730</p>
          <p className="ml-auto w-44 text-right">
            <span className="block border-b border-foreground/50 pr-2 font-serif text-2xl italic">Hedda Carrow</span>
            <span className="text-xs text-muted-foreground">signed by the owner</span>
          </p>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {full ? (
          <motion.p
            key="full"
            initial={{ opacity: 0, scale: calm ? 1 : 1.7, rotate: -9 }}
            animate={{ opacity: 1, scale: 1, rotate: -9 }}
            exit={{ opacity: 0 }}
            transition={calm ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 22 }}
            className="absolute right-4 bottom-56 border-3 border-destructive px-2.5 py-1 text-base font-bold tracking-wide text-destructive uppercase sm:right-auto sm:bottom-14 sm:left-[33%] sm:px-3 sm:text-2xl lg:left-[38%] lg:text-3xl"
          >
            All of it back
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
