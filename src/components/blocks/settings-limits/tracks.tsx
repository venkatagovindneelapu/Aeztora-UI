"use client"

import { Radio } from "@base-ui/react/radio"
import { cn } from "@/lib/utils"

import { Pattern } from "@/components/ui/pattern"
import { RadioGroup } from "@/components/ui/radio-group"

import { along, count, fits, limits, place, plans, yours, type PlanId } from "./data"

const slide = "transition-[clip-path,transform] duration-500 ease-out motion-reduce:transition-none"

/** Three plans side by side, and every limit as one bar that runs through them. */
export function Tracks({
  plan,
  onPlan,
  used,
}: {
  plan: PlanId
  onPlan: (plan: PlanId) => void
  used: Record<string, number>
}) {
  const chosen = place(plan)
  return (
    <div className="relative grid lg:grid-cols-[12rem_minmax(0,1fr)]">
      <div className="hidden border-b lg:block" />
      <RadioGroup
        value={plan}
        onValueChange={(value) => onPlan(value as PlanId)}
        aria-label="Plan to look at"
        className="grid grid-cols-3 gap-0 border-b"
      >
        {plans.map((item) => (
          <Radio.Root
            key={item.id}
            value={item.id}
            className="group relative cursor-pointer px-3 pt-3 pb-4 text-left transition-colors outline-none first:pl-0 hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:bg-muted sm:px-5 sm:first:pl-5"
          >
            <span className="block text-sm font-medium">
              {item.name}
              {item.id === yours && (
                <span className="font-normal text-muted-foreground max-sm:block"> Your plan</span>
              )}
            </span>
            <span className="mt-1 block font-heading text-2xl font-semibold tracking-tight sm:text-4xl">
              ${item.price}
            </span>
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-px h-0.5 scale-x-0 bg-foreground transition-transform duration-300 group-data-checked:scale-x-100 motion-reduce:transition-none"
            />
          </Radio.Root>
        ))}
      </RadioGroup>

      {limits.map((limit) => {
        const now = used[limit.id]
        const right = `${((2 - chosen) / 3) * 100}%`
        const end = `translateX(${(along(now, limit.ceilings) - 1) * 100}%)`
        const good = fits(now, limit, plan)
        return (
          <div key={limit.id} className="contents">
            <div className="flex items-baseline justify-between gap-3 pt-5 lg:flex-col lg:justify-center lg:gap-0 lg:border-b lg:py-5">
              <p className="text-sm font-medium">{limit.name}</p>
              <p className={cn("text-sm text-muted-foreground tabular-nums", !good && "text-warning")}>
                {count(now, limit.unit)} in use
              </p>
            </div>
            <div className="relative border-b pt-2 pb-4 lg:pt-6 lg:pb-5">
              <div className="relative h-5 overflow-hidden bg-muted">
                <span aria-hidden className={cn("absolute inset-0 border-r-2 border-warning bg-warning/15 text-warning", slide)} style={{ transform: end }}>
                  <Pattern variant="diagonal" size={7} className="absolute inset-0 size-full text-warning/70" />
                </span>
                <span aria-hidden className={cn("absolute inset-0", slide)} style={{ clipPath: `inset(0 ${right} 0 0)` }}>
                  <span className={cn("absolute inset-0 bg-foreground", slide)} style={{ transform: end }} />
                </span>
              </div>
              <div className="mt-2 grid grid-cols-3 text-[0.8rem] tabular-nums">
                {limit.ceilings.map((ceiling, index) => (
                  <span
                    key={plans[index].id}
                    className={cn(
                      "pr-2 text-right text-muted-foreground",
                      index === chosen && (good ? "font-medium text-foreground" : "font-medium text-warning")
                    )}
                  >
                    <span className="sr-only">{plans[index].name}: </span>
                    {count(ceiling, limit.unit)}
                  </span>
                ))}
              </div>
              {[1, 2, 3].map((line) => (
                <span
                  key={line}
                  aria-hidden
                  style={{ left: `calc(${(line / 3) * 100}% - 1px)` }}
                  className={cn(
                    "pointer-events-none absolute inset-y-0 w-px bg-border transition-colors",
                    line - 1 === chosen && "bg-foreground"
                  )}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
