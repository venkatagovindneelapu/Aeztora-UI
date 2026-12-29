"use client"

import { CheckIcon } from "lucide-react"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { limits, type Limit, type Plan } from "./data"

const count = (value: number) => value.toLocaleString("en-US")

/** One plan. On wide screens its rows line up with the sliders. */
export function PlanColumn({ plan, month, price, fits, calm }: { plan: Plan; month: Record<Limit, number>; price: number; fits: boolean; calm: boolean }) {
  return (
    <article className="relative rounded-xl bg-card px-4 ring-1 ring-foreground/10 lg:row-span-6 lg:grid lg:grid-rows-subgrid">
      {fits && <motion.span aria-hidden layoutId={calm ? undefined : "pricing-fit-frame"} transition={{ type: "spring", stiffness: 260, damping: 30 }} className="pointer-events-none absolute -inset-px rounded-xl border-2 border-brand shadow-floating" />}

      <header className="pt-5 pb-5">
        <div className="flex h-6 items-center justify-between gap-2">
          <h3 className="font-heading text-lg font-semibold tracking-tight">{plan.name}</h3>
          {fits && (
            <span className="flex items-center gap-1 text-sm font-medium text-brand">
              <CheckIcon aria-hidden className="size-4" />
              Fits
            </span>
          )}
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">{plan.note}</p>
        <p className="mt-4 flex items-baseline gap-1.5">
          <span className="font-heading text-5xl font-semibold tracking-tight tabular-nums">€{price}</span>
          <span className="text-sm text-muted-foreground">a month</span>
        </p>
      </header>

      {limits.map((limit) => {
        const used = month[limit.id]
        const holds = plan.holds[limit.id]
        const over = used - holds
        return (
          <div key={limit.id} className="flex flex-col justify-center gap-2.5 border-t py-4 text-sm lg:h-24">
            <div className="flex items-baseline justify-between gap-2">
              <span className="tabular-nums">
                {count(holds)} <span className="text-muted-foreground">{limit.short}</span>
              </span>
              <span className={cn("text-xs tabular-nums", over > 0 ? "font-medium text-destructive" : "text-muted-foreground")}>{over > 0 ? `${count(over)} too many` : `${Math.round((used / holds) * 100)}%`}</span>
            </div>
            <div aria-hidden className={cn("h-2 overflow-hidden rounded-xs bg-foreground/10", over > 0 && "ring-1 ring-destructive/50")}>
              <div
                className={cn("size-full origin-left transition-transform duration-300 ease-out motion-reduce:transition-none", over > 0 ? "bg-destructive/70" : fits ? "bg-brand" : "bg-foreground/40")}
                style={{ transform: `scaleX(${Math.min(1, used / holds)})` }}
              />
            </div>
          </div>
        )
      })}

      <div className="border-t py-4">
        <Button size="lg" variant={fits ? "default" : "outline"} className="relative w-full" nativeButton={false} render={<a href={plan.id === "open" ? "#chat" : "#usage"} />}>
          {plan.button}
        </Button>
      </div>
    </article>
  )
}
