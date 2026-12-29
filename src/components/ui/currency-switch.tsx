"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

import { NumberTicker } from "@/components/ui/number-ticker"

type Currency = {
  /** Three-letter code, such as "EUR". */
  code: string
  /** The name in words, such as "Euro". */
  name: string
  /** How much of this currency one unit of the first currency buys. */
  rate: number
}

const CurrencyContext = React.createContext<{
  currencies: Currency[]
  current: Currency
  choose: (code: string) => void
  locale: string
} | null>(null)

/** The chosen currency, for your own parts. */
function useCurrency() {
  const context = React.useContext(CurrencyContext)
  if (!context) throw new Error("Put this inside a CurrencyProvider.")
  return context
}

/** Wrap the page in it. Every CurrencyPrice inside follows the same choice. */
function CurrencyProvider({
  currencies,
  value,
  defaultValue,
  onValueChange,
  locale = "en-US",
  children,
}: {
  /** The first one is the currency your amounts are written in. Its rate is 1. */
  currencies: Currency[]
  value?: string
  defaultValue?: string
  onValueChange?: (code: string) => void
  locale?: string
  children: React.ReactNode
}) {
  const [inner, setInner] = React.useState(defaultValue ?? currencies[0].code)
  const code = value ?? inner
  const context = React.useMemo(
    () => ({
      currencies,
      current: currencies.find((item) => item.code === code) ?? currencies[0],
      choose: (next: string) => {
        setInner(next)
        onValueChange?.(next)
      },
      locale,
    }),
    [currencies, code, onValueChange, locale]
  )
  return <CurrencyContext value={context}>{children}</CurrencyContext>
}

const signOf = (code: string, locale: string) =>
  new Intl.NumberFormat(locale, { style: "currency", currency: code, currencyDisplay: "narrowSymbol" })
    .formatToParts(0)
    .find((part) => part.type === "currency")?.value ?? code

/** One cell per currency: its sign and its code. */
function CurrencySwitch({
  size = "default",
  className,
  "aria-label": label = "Currency",
  ...props
}: Omit<RadioGroup.Props<string>, "value" | "defaultValue" | "onValueChange"> & {
  /** `sm` puts the sign and the code on one line. */
  size?: "sm" | "default"
}) {
  const id = React.useId()
  const { currencies, current, choose, locale } = useCurrency()

  return (
    <RadioGroup
      data-slot="currency-switch"
      aria-label={label}
      value={current.code}
      onValueChange={(next) => choose(next as string)}
      className={cn(
        "flex w-fit max-w-full divide-x divide-foreground/10 rounded-lg bg-card shadow-control ring-1 ring-foreground/12",
        className
      )}
      {...props}
    >
      {currencies.map((item) => {
        const sign = signOf(item.code, locale)
        return (
          <Radio.Root
            key={item.code}
            value={item.code}
            aria-label={item.name}
            title={item.name}
            data-slot="currency-switch-item"
            className={cn(
              "relative isolate flex min-w-0 flex-1 cursor-default items-center justify-center font-medium text-muted-foreground outline-none transition-colors select-none first:rounded-l-lg last:rounded-r-lg not-data-checked:hover:text-foreground focus-visible:z-2 focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:text-primary-foreground",
              size === "sm" ? "h-8 gap-1 px-2 text-xs" : "h-14 w-14 flex-col gap-0.5"
            )}
          >
            {item.code === current.code ? (
              <motion.span
                layoutId={`${id}-thumb`}
                transition={{ type: "spring", duration: 0.4, bounce: 0.12 }}
                className="absolute inset-0 -z-1 rounded-[inherit] bg-primary"
              />
            ) : null}
            {sign !== item.code || size === "default" ? (
              <span className={cn(size === "default" && (sign.length > 2 ? "text-sm leading-6" : "text-lg leading-6"))}>{sign}</span>
            ) : null}
            <span className={cn("font-mono", size === "default" && "text-[0.625rem] leading-3 tracking-wider")}>{item.code}</span>
          </Radio.Root>
        )
      })}
    </RadioGroup>
  )
}

/** An amount that follows the chosen currency. The digits roll to the new price. */
function CurrencyPrice({
  amount,
  prices,
  round,
  ...props
}: Omit<React.ComponentProps<typeof NumberTicker>, "value" | "format" | "locale"> & {
  /** The price in the first currency. */
  amount: number
  /** Fixed prices by currency code. They win over the rate. */
  prices?: Record<string, number>
  /** Rounds a converted price up to a multiple of this, for example 1 for whole units. */
  round?: number
}) {
  const { current, currencies, locale } = useCurrency()
  const own = prices?.[current.code]
  const converted = amount * current.rate
  // Rounding first to six places stops 24 x 1.1 from landing just above a whole number.
  const exact = Number(converted.toFixed(6))
  const value =
    own ?? (current.code === currencies[0].code || !round ? exact : Math.ceil(exact / round) * round)

  return (
    <NumberTicker
      value={value}
      locale={locale}
      format={{
        style: "currency",
        currency: current.code,
        currencyDisplay: "narrowSymbol",
        ...(Number.isInteger(value) && { minimumFractionDigits: 0, maximumFractionDigits: 0 }),
      }}
      data-slot="currency-price"
      {...props}
    />
  )
}

/** One line that says which rate is used. It stays empty for the first currency. */
function CurrencyRate({ className, children, ...props }: React.ComponentProps<"p">) {
  const { current, currencies, locale } = useCurrency()
  const base = currencies[0]
  const rate = new Intl.NumberFormat(locale, { maximumFractionDigits: 4 }).format(current.rate)

  return (
    <p data-slot="currency-rate" aria-live="polite" className={cn("text-xs text-muted-foreground tabular-nums", className)} {...props}>
      {current.code === base.code ? `Prices in ${base.name}` : `${current.name}: 1 ${base.code} = ${rate} ${current.code}`}
      {children}
    </p>
  )
}

export { CurrencyPrice, CurrencyProvider, CurrencyRate, CurrencySwitch, useCurrency, type Currency }
