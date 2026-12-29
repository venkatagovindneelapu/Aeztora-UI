"use client"

import { Collapsible } from "@base-ui/react/collapsible"
import { ArrowRightIcon, CheckIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CurrencyPrice } from "@/components/ui/currency-switch"
import { cn } from "@/lib/utils"

import { yearly, type Plan } from "./data"

/** One plan as one line of large type. It opens under its own name. */
export function PlanLine({ plan, open, byYear, onOpenChange }: { plan: Plan; open: boolean; byYear: boolean; onOpenChange: (open: boolean) => void }) {
  const prices = byYear ? yearly(plan.month) : plan.month

  return (
    <Collapsible.Root open={open} onOpenChange={onOpenChange} className="border-b border-foreground/60">
      <h3>
        <Collapsible.Trigger className="group flex w-full items-center gap-3 py-4 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:gap-6 sm:py-6">
          <PlusIcon aria-hidden className={cn("size-5 shrink-0 text-muted-foreground transition-[rotate,color] duration-300 group-hover:text-foreground motion-reduce:transition-none sm:size-8", open && "rotate-45 text-brand group-hover:text-brand")} strokeWidth={1.5} />
          <span
            className={cn(
              "min-w-0 flex-1 font-heading text-[clamp(2.5rem,9vw,7.5rem)] leading-[0.95] font-semibold tracking-[-0.045em] transition-[translate,color] duration-300 ease-out motion-reduce:transition-none",
              open ? "translate-x-0" : "text-muted-foreground group-hover:translate-x-2 group-hover:text-foreground sm:group-hover:translate-x-4"
            )}
          >
            {plan.name}
          </span>
          <span className={cn("shrink-0 text-right transition-colors duration-300", !open && "text-muted-foreground group-hover:text-foreground")}>
            <CurrencyPrice amount={prices.USD} prices={prices} className="font-heading text-[clamp(1.75rem,5.5vw,4.5rem)] leading-none font-semibold tracking-[-0.04em]" />
          </span>
        </Collapsible.Trigger>
      </h3>
      <Collapsible.Panel className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-300 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
        <div className="grid gap-x-10 gap-y-8 pt-1 pb-8 sm:pl-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)_auto]">
          <div>
            <p className="max-w-60 text-pretty text-muted-foreground">{plan.who}</p>
            <dl className="mt-4 grid max-w-72 text-sm">
              {plan.facts.map((fact) => (
                <div key={fact.label} className="flex justify-between gap-4 border-t py-1.5">
                  <dt className="text-muted-foreground">{fact.label}</dt>
                  <dd className="font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className="grid content-start gap-2">
            {plan.holds.map((line) => (
              <li key={line} className="flex gap-2.5">
                <CheckIcon aria-hidden className="mt-1 size-4 shrink-0 text-brand" />
                {line}
              </li>
            ))}
          </ul>
          <div className="md:col-span-2 lg:col-span-1 lg:text-right">
            <p className="text-sm text-muted-foreground">
              A month, before tax
              {plan.month.USD ? (
                <span className="block">
                  {byYear ? <><CurrencyPrice amount={plan.month.USD * 10} prices={Object.fromEntries(Object.entries(plan.month).map(([code, price]) => [code, price * 10]))} /> once a year</> : <>Stop any month</>}
                </span>
              ) : (
                <span className="block">No card, no end date</span>
              )}
            </p>
            <Button size="lg" className="mt-4 h-11 px-5 max-sm:w-full" nativeButton={false} render={<a href="#start" />}>
              {plan.button}
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}
