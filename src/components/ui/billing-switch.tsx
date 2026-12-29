"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { NumberTicker } from "@/components/ui/number-ticker"
import { Pattern } from "@/components/ui/pattern"

type BillingPeriod = {
  value: string
  /** The word on the switch, such as "Yearly". */
  label: string
  /** How many months one payment covers. */
  months: number
  /** The price of one payment, not of one month. */
  price: number
}

/** What a period costs over the longest one, against paying the first period all along. */
function billingSaving(periods: BillingPeriod[], value: string) {
  const first = periods[0]
  const period = periods.find((item) => item.value === value) ?? first
  const span = Math.max(...periods.map((item) => item.months))
  const full = (first.price / first.months) * span
  const cost = (period.price / period.months) * span
  return {
    period,
    span,
    perMonth: period.price / period.months,
    saved: full - cost,
    share: full ? (full - cost) / full : 0,
    /** Months of the span that are paid for, at the first period's price. */
    paidMonths: full ? (cost / full) * span : span,
  }
}

const money = (value: number, currency: string, locale: string) =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value)

/** One month: ink where it is paid for, hatched where it is not. */
function Month({ index, paid }: { index: number; paid: number }) {
  const reduceMotion = useReducedMotion()
  const part = Math.min(1, Math.max(0, paid - index))

  return (
    <span
      data-slot="billing-switch-month"
      className="relative h-5 flex-1 overflow-hidden rounded-[2px] text-success ring-1 ring-current/40 ring-inset"
    >
      <Pattern variant="diagonal" size={5} className="text-success/70 dark:text-success/60" />
      <motion.span
        className="absolute inset-0 origin-left bg-foreground"
        initial={false}
        animate={{ scaleX: part }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { type: "spring", duration: 0.45, bounce: 0, delay: part < 1 ? (12 - index) * 0.03 : index * 0.03 }
        }
      />
    </span>
  )
}

/** Picks how often someone pays. The saving comes from the prices you pass, never from a typed percentage. */
function BillingSwitch({
  periods,
  value,
  defaultValue,
  onValueChange,
  showMonths = true,
  currency = "USD",
  locale = "en-US",
  name,
  className,
  "aria-label": label = "Billing period",
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  /** From short to long. Savings are measured against the first one. */
  periods: BillingPeriod[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Draws the longest period as months, with the free ones hatched. */
  showMonths?: boolean
  currency?: string
  locale?: string
  /** Name of the form field. */
  name?: string
}) {
  const id = React.useId()
  const [inner, setInner] = React.useState(defaultValue ?? periods[0].value)
  const chosen = value ?? inner
  const { span, saved, share, paidMonths } = billingSaving(periods, chosen)
  const freeMonths = Math.round((span - paidMonths) * 10) / 10

  return (
    <div data-slot="billing-switch" className={cn("grid w-full min-w-0 gap-3 text-sm", className)} {...props}>
      <RadioGroup
        aria-label={label}
        name={name}
        value={chosen}
        onValueChange={(next) => {
          setInner(next as string)
          onValueChange?.(next as string)
        }}
        className="flex gap-1 rounded-xl bg-muted p-1 ring-1 ring-foreground/5 ring-inset"
      >
        {periods.map((item) => {
          const saving = Math.round(billingSaving(periods, item.value).share * 100)
          return (
            <Radio.Root
              key={item.value}
              value={item.value}
              data-slot="billing-switch-item"
              className="group/period relative isolate flex min-h-9 min-w-0 flex-1 cursor-default flex-wrap items-center justify-center gap-x-2 rounded-lg px-2 py-1.5 leading-tight font-medium text-muted-foreground outline-none transition-colors select-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:text-foreground"
            >
              {item.value === chosen ? (
                <motion.span
                  layoutId={`${id}-thumb`}
                  transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
                  className="absolute inset-0 -z-1 rounded-lg bg-card shadow-raised ring-1 ring-foreground/10 dark:bg-accent"
                />
              ) : null}
              {item.label}
              {saving > 0 ? (
                <span className="text-xs font-normal text-success tabular-nums">
                  <span className="sr-only">saves </span>
                  <span aria-hidden>-</span>
                  {saving}%
                </span>
              ) : null}
            </Radio.Root>
          )
        })}
      </RadioGroup>

      {showMonths ? (
        <div data-slot="billing-switch-months" className="grid gap-2">
          <div aria-hidden className="flex gap-1">
            {Array.from({ length: span }, (_, index) => (
              <Month key={index} index={index} paid={paidMonths} />
            ))}
          </div>
          <p aria-live="polite" className="flex items-baseline justify-between gap-3 text-xs text-muted-foreground">
            <span>
              {freeMonths > 0
                ? `${span} months for the price of ${Math.round(paidMonths * 10) / 10}`
                : `${span} months, all at the full price`}
            </span>
            <span className={cn("flex shrink-0 items-baseline gap-1 transition-colors", share > 0 && "font-medium text-success")}>
              You save
              <NumberTicker
                value={saved}
                locale={locale}
                format={{
                  style: "currency",
                  currency,
                  minimumFractionDigits: Number.isInteger(saved) ? 0 : 2,
                  maximumFractionDigits: 2,
                }}
              />
            </span>
          </p>
        </div>
      ) : (
        <span aria-live="polite" className="sr-only">
          {saved > 0 ? `You save ${money(saved, currency, locale)} in ${span} months` : "Full price"}
        </span>
      )}
    </div>
  )
}

export { BillingSwitch, billingSaving, type BillingPeriod }
