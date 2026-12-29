"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRightIcon, ArrowLeftRightIcon, ChevronRightIcon, MinusIcon, PlusIcon, TrendingDownIcon, TrendingUpIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { cn } from "@/lib/utils"
import { features, plans, type PlanId } from "./data"

const kinds = {
  added: { title: "New for you", icon: PlusIcon, tone: "text-success" },
  changed: { title: "More than before", icon: TrendingUpIcon, tone: "text-brand" },
  less: { title: "Less than before", icon: TrendingDownIcon, tone: "text-warning" },
  gone: { title: "You would lose", icon: MinusIcon, tone: "text-warning" },
} as const

function compare(from: PlanId, to: PlanId) {
  const up = plans.findIndex((plan) => plan.id === to) > plans.findIndex((plan) => plan.id === from)
  const kindOf = (feature: (typeof features)[number]) => {
    const [before, after] = [feature[from], feature[to]]
    if (before === after) return "same" as const
    if (!before) return "added" as const
    if (!after) return "gone" as const
    return up ? ("changed" as const) : ("less" as const)
  }
  return features.map((feature) => ({ ...feature, kind: kindOf(feature), before: feature[from], after: feature[to] }))
}

export function PricingPlanDiff() {
  const [from, setFrom] = React.useState<PlanId>("start")
  const [to, setTo] = React.useState<PlanId>("team")
  const rows = compare(from, to)
  const same = rows.filter((row) => row.kind === "same" && row.after)
  const target = plans.find((plan) => plan.id === to) ?? plans[1]
  const source = plans.find((plan) => plan.id === from) ?? plans[0]
  const pick = (side: "from" | "to", id: PlanId) => {
    // Two times the same plan has no difference, so the other side makes room.
    if (side === "from") {
      if (id === to) setTo(from)
      setFrom(id)
    } else {
      if (id === from) setFrom(to)
      setTo(id)
    }
  }

  return (
    <section className="w-full bg-background py-20 text-foreground sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="max-w-2xl font-heading text-4xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-5xl">See only what changes</h2>
        <div className="mt-10 grid items-stretch border sm:grid-cols-[1fr_auto_1fr]">
          <PlanSide label="You have" plan={source} onPick={(id) => pick("from", id)} />
          <div className="flex items-center justify-center border-y px-3 py-2 sm:border-x sm:border-y-0">
            <Button variant="outline" size="icon" aria-label="Swap the two plans" onClick={() => { setFrom(to); setTo(from) }}>
              <ArrowLeftRightIcon />
            </Button>
          </div>
          <PlanSide label="You look at" plan={target} onPick={(id) => pick("to", id)} strong />
        </div>

        <div aria-live="polite" className="mt-10 flex flex-col gap-10">
          <AnimatePresence mode="popLayout" initial={false}>
            {(Object.keys(kinds) as (keyof typeof kinds)[]).map((kind) => {
              const list = rows.filter((row) => row.kind === kind)
              if (!list.length) return null
              const { title, icon: Icon, tone } = kinds[kind]
              return (
                <motion.div key={kind} layout="position" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="grid gap-x-10 gap-y-3 lg:grid-cols-[14rem_1fr]">
                  <h3 className="flex items-center gap-2 self-start font-heading text-lg font-semibold tracking-tight lg:pt-3">
                    <Icon className={cn("size-4", tone)} aria-hidden />
                    {title}
                    <span className="text-sm font-normal text-muted-foreground tabular-nums">{list.length}</span>
                  </h3>
                  <ul className="border-t">
                    {list.map((row) => (
                      <li key={row.name} className="grid gap-x-6 border-b py-3 text-sm sm:grid-cols-[1fr_1fr] sm:items-center">
                        <span>
                          <span className="font-medium">{row.name}</span>
                          <span className="block text-muted-foreground">{row.note}</span>
                        </span>
                        <span className="flex flex-wrap items-center gap-2 pt-1.5 sm:pt-0">
                          {row.before ? <span className={cn("text-muted-foreground", !row.after && "line-through")}>{row.before}</span> : null}
                          {row.before && row.after ? <ArrowRightIcon className="size-3.5 text-muted-foreground" aria-label="becomes" /> : null}
                          {row.after ? <span className="font-medium">{row.after}</span> : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        <div className="mt-8 flex flex-wrap items-start justify-between gap-6">
          <Collapsible className="max-w-xl text-sm">
            <CollapsibleTrigger className="group flex min-h-8 items-center gap-1.5 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
              <ChevronRightIcon className="size-4 transition-transform group-data-panel-open:rotate-90 motion-reduce:transition-none" aria-hidden />
              {same.length} things stay as they are
            </CollapsibleTrigger>
            <CollapsibleContent>
              <p className="pt-2 pl-5.5 leading-relaxed text-muted-foreground">{same.map((row) => row.name).join(", ")}</p>
            </CollapsibleContent>
          </Collapsible>
          <Button size="lg" nativeButton={false} render={<a href="#app" />}>
            Try {target.name} for 30 days
          </Button>
        </div>
      </div>
    </section>
  )
}

function PlanSide({ label, plan, onPick, strong }: { label: string; plan: (typeof plans)[number]; onPick: (id: PlanId) => void; strong?: boolean }) {
  const id = React.useId()
  return (
    <div className={cn("p-5 sm:p-6", strong && "bg-card")}>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm text-muted-foreground">{label}</label>
        <NativeSelect id={id} value={plan.id} onChange={(event) => onPick(event.target.value as PlanId)}>
          {plans.map((option) => (
            <NativeSelectOption key={option.id} value={option.id}>{option.name}</NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
      <p className="mt-6 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">{plan.name}</p>
      <p className="mt-2 text-sm">{plan.price}</p>
      <p className="mt-0.5 text-sm text-muted-foreground">{plan.note}</p>
    </div>
  )
}
