"use client"

import * as React from "react"
import { AnimatePresence } from "motion/react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { rules, type Verdict } from "./data"
import { RuleTile } from "./rule-tile"

const filters: { value: Verdict | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "depends", label: "It depends" },
]

/** House rules, answered with one huge word each. The reason is one press away. */
export function FaqYesNo() {
  const [filter, setFilter] = React.useState<Verdict | "all">("all")
  const [open, setOpen] = React.useState<string>("Is there parking?")
  const calm = useReducedMotion()
  const shown = rules.filter((rule) => filter === "all" || rule.verdict === filter)

  return (
    <section aria-labelledby="yes-no-title" className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div>
            <h2 id="yes-no-title" className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              Can I, may I, what if I
            </h2>
            <p className="mt-4 max-w-lg text-base text-pretty text-muted-foreground">
              The rules of Low Tide, three days of music on Harrow Beach, 15 to 17 May. One word first, the reason when you press.
            </p>
          </div>
          <ToggleGroup
            variant="tray"
            required
            aria-label="Show answers"
            value={[filter]}
            onValueChange={(value) => setFilter(value[0] as Verdict | "all")}
          >
            {filters.map((item) => (
              <ToggleGroupItem key={item.value} value={item.value} className="gap-2 px-2.5 sm:px-3">
                {item.label}
                <span className="text-muted-foreground tabular-nums">
                  {item.value === "all" ? rules.length : rules.filter((rule) => rule.verdict === item.value).length}
                </span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <ul className="mt-10 grid grid-flow-dense grid-cols-2 gap-1.5 sm:mt-14 sm:gap-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((rule) => (
              <RuleTile
                key={rule.question}
                rule={rule}
                calm={calm}
                open={open === rule.question}
                onToggle={() => setOpen((now) => (now === rule.question ? "" : rule.question))}
              />
            ))}
          </AnimatePresence>
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">
          Something else?{" "}
          <a href="mailto:gate@lowtide.example" className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
            Ask the gate
          </a>
          . Bea answers until the day before.
        </p>
      </div>
    </section>
  )
}
