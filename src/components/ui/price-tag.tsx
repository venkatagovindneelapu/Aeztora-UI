"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { cva, type VariantProps } from "class-variance-authority"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { NumberTicker } from "@/components/ui/number-ticker"

const priceTagVariants = cva(
  "inline-flex w-fit max-w-full flex-col gap-1 text-foreground tabular-nums data-muted:text-muted-foreground",
  {
    variants: {
      size: {
        sm: "text-base [--small:0.72em]",
        default: "text-2xl [--small:0.5em]",
        lg: "text-4xl [--small:0.42em]",
        xl: "text-6xl [--small:0.36em]",
      },
    },
    defaultVariants: { size: "default" },
  }
)

type Per = {
  /** How much is in the pack, counted in `unit`. 250 g of coffee priced per kilo is 0.25. */
  amount: number
  /** The unit of the comparison, such as "kg", "l" or "piece". */
  unit: string
}

/** A price the way shops write it: small currency sign, large whole number, small cents. */
function PriceTag({
  value,
  was,
  per,
  saving = "percent",
  prefix,
  note,
  muted = false,
  currency = "USD",
  locale = "en-US",
  size = "default",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "prefix"> &
  VariantProps<typeof priceTagVariants> & {
    /** The price now. Change it and the digits roll. */
    value: number
    /** The price before. Shows struck through, with the saving on a small tag. */
    was?: number
    /** Adds the price per unit under the price. */
    per?: Per
    /** Write the saving as a percentage, as money, or leave it out. */
    saving?: "percent" | "amount" | false
    /** A word before the price, such as "From". */
    prefix?: string
    /** A few words under the price, such as "incl. VAT". */
    note?: React.ReactNode
    /** Quiet colours, for things you can't buy now. */
    muted?: boolean
    currency?: string
    /** Language of the separators. Fixed, so server and visitor write the same. */
    locale?: string
  }) {
  const calm = useReducedMotion()
  const money = new Intl.NumberFormat(locale, { style: "currency", currency })
  const round = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    trailingZeroDisplay: "stripIfInteger",
  })
  const parts = money.formatToParts(value)
  const sign = parts.find((part) => part.type === "currency")?.value
  const signFirst = parts[0]?.type === "currency"
  const digits = money.resolvedOptions().maximumFractionDigits ?? 2
  const scale = 10 ** digits
  // Counted in cents, so 96.75 never becomes 96.74.
  const cents = Math.round(value * scale)
  const whole = Math.floor(cents / scale)
  const rest = cents % scale
  const isLess = was !== undefined && was > value
  // Raised cents need height. At text size the price is written in one go.
  const plain = size === "sm"
  const small = "text-(length:--small) leading-[1.5]"

  return (
    <div
      data-slot="price-tag"
      data-size={size}
      data-muted={muted || undefined}
      className={cn(priceTagVariants({ size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-end gap-x-[0.35em] gap-y-1">
        <span className="sr-only">
          {[prefix, round.format(value), isLess && `was ${round.format(was)}`]
            .filter(Boolean)
            .join(", ")}
        </span>
        <span aria-hidden className="inline-flex items-start leading-none font-semibold tracking-tight">
          {prefix ? (
            <span className={cn(small, "mr-[0.4em] self-end font-medium tracking-normal text-muted-foreground")}>
              {prefix}
            </span>
          ) : null}
          {signFirst && !plain ? <span className={cn(small, "mr-[0.12em]")}>{sign}</span> : null}
          <NumberTicker
            value={plain ? value : whole}
            locale={locale}
            format={plain ? { style: "currency", currency } : undefined}
            className="leading-[1.05]"
          />
          {digits > 0 && !plain ? (
            <NumberTicker
              value={rest}
              locale={locale}
              format={{ minimumIntegerDigits: digits }}
              className={cn(small, "ml-[0.14em]")}
            />
          ) : null}
          {signFirst || plain ? null : <span className={cn(small, "ml-[0.2em]")}>{sign}</span>}
        </span>
        <AnimatePresence initial={false} mode="popLayout">
          {isLess ? (
            <motion.span
              key="was"
              aria-hidden
              initial={calm ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="inline-flex max-w-full items-center gap-2 pb-[0.1em] text-[max(0.8125rem,0.36em)] leading-tight"
            >
              <span className="relative text-muted-foreground">
                {round.format(was)}
                <motion.span
                  className="absolute inset-x-[-2px] top-1/2 h-px origin-left bg-current"
                  initial={calm ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.15, duration: 0.3, ease: "easeOut" }}
                />
              </span>
              {saving ? (
                // A paper tag on a string: it swings in from the hole on its left.
                <motion.span
                  data-slot="price-tag-saving"
                  className="relative inline-flex h-5 origin-left items-center bg-primary pr-2 pl-4 text-xs font-medium whitespace-nowrap text-primary-foreground [clip-path:polygon(0.5rem_0,100%_0,100%_100%,0.5rem_100%,0_50%)]"
                  initial={calm ? false : { rotate: 24 }}
                  animate={{ rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 9, delay: 0.1 }}
                >
                  <span className="absolute left-2 size-1 rounded-full bg-background" />
                  {saving === "percent"
                    ? `${Math.round((1 - value / was) * 100)}% off`
                    : `Save ${round.format(was - value)}`}
                </motion.span>
              ) : null}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
      {per || note ? (
        <span className="flex flex-wrap gap-x-2 text-xs leading-4 text-muted-foreground">
          {per ? (
            <span data-slot="price-tag-unit">
              {money.format(value / per.amount)} per {per.unit}
            </span>
          ) : null}
          {note ? <span>{note}</span> : null}
        </span>
      ) : null}
    </div>
  )
}

export { PriceTag, priceTagVariants }
