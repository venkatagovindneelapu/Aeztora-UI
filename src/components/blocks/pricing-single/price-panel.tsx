"use client"

import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { MONTHLY, TRIAL_DAYS, YEARLY_A_MONTH, type Billing } from "./included"
import { SheetDrawing } from "./sheet-drawing"

/** The price, dark in both themes. The plain `dark` class turns every token inside it. */
export function PricePanel({
  billing,
  onBillingChange,
}: {
  billing: Billing
  onBillingChange: (billing: Billing) => void
}) {
  const yearly = billing === "yearly"
  const aMonth = yearly ? YEARLY_A_MONTH : MONTHLY
  const kept = (MONTHLY - YEARLY_A_MONTH) * 12

  const facts = [
    {
      term: yearly ? "Billed once a year" : "Twelve months come to",
      detail: `$${aMonth * 12}`,
    },
    {
      term: yearly ? "You keep" : "Yearly would keep you",
      detail: `$${kept} a year`,
    },
    { term: "First charge", detail: `After ${TRIAL_DAYS} days` },
  ]

  return (
    <div className="dark flex flex-col overflow-hidden rounded-lg bg-background text-foreground shadow-raised ring-1 ring-foreground/10">
      <div className="flex items-center justify-between gap-3 border-b px-5 py-2.5 sm:px-6">
        <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
          The plan
        </p>
        <ToggleGroup
          variant="tray"
          size="sm"
          required
          aria-label="How often you pay"
          value={[billing]}
          onValueChange={(value) => onBillingChange(value[0] as Billing)}
        >
          <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
          <ToggleGroupItem value="yearly">Yearly</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="px-5 pt-7 sm:px-6">
        <p className="flex items-baseline gap-2.5">
          <NumberTicker
            value={aMonth}
            format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
            className="text-7xl font-semibold tracking-[-0.045em]"
          />
          <span className="text-muted-foreground">a month</span>
        </p>
        <dl className="mt-5 divide-y border-y text-sm tabular-nums">
          {facts.map((fact) => (
            <div key={fact.term} className="flex justify-between gap-4 py-2">
              <dt className="text-muted-foreground">{fact.term}</dt>
              <dd className="font-medium">{fact.detail}</dd>
            </div>
          ))}
        </dl>

        <Button size="lg" className="mt-6 h-10 w-full">
          Start {TRIAL_DAYS} days free
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <p className="mt-2.5 text-center text-xs text-muted-foreground">
          No card until the trial ends.
        </p>
      </div>

      <div className="mt-auto px-5 pt-8 pb-5 sm:px-6">
        <SheetDrawing className="w-full text-foreground" />
        <p className="mt-2 flex justify-between font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
          <span>Roll 14, frames 21 to 24</span>
          <span>1 keeper</span>
        </p>
      </div>
    </div>
  )
}
