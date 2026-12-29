"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { PlusIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"
import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"

import { DISCOUNT, money, steps, type Choice } from "./data"

/** What is in the set, how far the discount has come, and what it costs. */
export function TotalBar({ picked, added, onAdd }: { picked: (Choice | undefined)[]; added: boolean; onAdd: () => void }) {
  const calm = useReducedMotion()
  const chosen = picked.filter((choice) => choice !== undefined)
  const sum = chosen.reduce((total, choice) => total + choice.price, 0)
  const percent = DISCOUNT[chosen.length]
  const off = Math.round(sum * percent) / 100

  return (
    <div className="mt-4 grid items-center gap-x-8 gap-y-5 rounded-xl border bg-muted/50 p-4 sm:p-5 lg:grid-cols-[auto_1fr_auto]">
      <div className="flex items-center gap-1.5" aria-hidden>
        {picked.map((choice, at) => (
          <React.Fragment key={steps[at].id}>
            {at ? <PlusIcon className="size-3.5 shrink-0 text-muted-foreground" /> : null}
            <span className="relative size-14 overflow-hidden rounded-lg border border-dashed border-foreground/25 bg-background sm:size-16">
              <AnimatePresence initial={false}>
                {choice ? (
                  <motion.img key={choice.id} src={samplePhoto(choice.photo)} alt="" initial={calm ? false : { y: "-100%" }} animate={{ y: 0 }} exit={calm ? { opacity: 0 } : { y: "100%" }} transition={{ type: "spring", duration: 0.5, bounce: 0.15 }} className="absolute inset-0 size-full object-cover" />
                ) : null}
              </AnimatePresence>
            </span>
          </React.Fragment>
        ))}
      </div>

      <ol className="grid grid-cols-3 gap-1.5 text-sm" aria-label="Discount">
        {[2, 3, 4].map((pieces) => {
          const reached = chosen.length >= pieces
          return (
            <li key={pieces} className={cn("transition-colors", reached ? "text-foreground" : "text-muted-foreground")}>
              <span className="block h-1.5 overflow-hidden rounded-xs bg-foreground/10">
                <span className={cn("block h-full origin-left bg-brand transition-transform duration-300 ease-out motion-reduce:transition-none", reached ? "scale-x-100" : "scale-x-0")} />
              </span>
              <span className="mt-2 block font-medium tabular-nums">{DISCOUNT[pieces]}% off</span>
              <span className="block text-xs text-muted-foreground">{pieces} pieces</span>
              {reached ? <span className="sr-only">reached</span> : null}
            </li>
          )
        })}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div aria-live="polite">
          <p className="text-sm text-muted-foreground tabular-nums">
            {off ? (
              <>
                <s>{money(sum)}</s> <span className="font-medium text-brand">You save {money(off)}</span>
              </>
            ) : (
              "Two pieces start the discount"
            )}
          </p>
          <NumberTicker value={sum - off} format={{ style: "currency", currency: "GBP" }} className="font-heading text-3xl font-semibold tracking-tight" />
        </div>
        {added ? (
          <Button size="lg" variant="outline" className="h-10 min-w-40 px-4" nativeButton={false} render={<a href="#cart" />}>
            Go to the cart
          </Button>
        ) : (
          <Button size="lg" className="h-10 min-w-40 px-4" disabled={!chosen.length} onClick={onAdd}>
            Add the set
          </Button>
        )}
      </div>
    </div>
  )
}
