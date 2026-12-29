"use client"

import * as React from "react"
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react"
import { cn } from "@/lib/utils"

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
const mod = (value: number, by: number) => ((value % by) + by) % by

/** Splits a number into characters. Keys count from the decimal point, so a digit keeps its place. */
function splitNumber(value: number, formatter: Intl.NumberFormat) {
  const parts = formatter.formatToParts(value)
  let place = parts
    .filter((part) => part.type === "integer")
    .reduce((sum, part) => sum + part.value.length, 0)
  return parts.flatMap((part) => {
    if (part.type !== "integer" && part.type !== "fraction") {
      const near = part.type === "group" ? place : ""
      return [{ key: `${part.type}${near}`, char: part.value, digit: false }]
    }
    return [...part.value].map((char) => ({
      key: `digit${place--}`,
      char,
      digit: /\d/.test(char),
    }))
  })
}

function Glyph({
  glyph,
  position,
}: {
  glyph: number
  position: MotionValue<number>
}) {
  // The ten digits sit on a wheel. Each one knows how far it is from the front.
  const y = useTransform(
    position,
    (at) => `${(mod(glyph - at + 5, 10) - 5) * 100}%`
  )
  return (
    <motion.span className="absolute inset-0 py-[0.1em] text-center" style={{ y }}>
      {glyph}
    </motion.span>
  )
}

function Wheel({
  digit,
  value,
  duration,
}: {
  digit: number
  value: number
  duration: number
}) {
  const position = useMotionValue(digit)
  const target = React.useRef(digit)
  const lastValue = React.useRef(value)
  const reduceMotion = useReducedMotion()

  React.useEffect(() => {
    const rising = value >= lastValue.current
    lastValue.current = value
    // Roll up when the number grows and down when it shrinks, even past nine.
    const step = rising
      ? mod(digit - target.current, 10)
      : -mod(target.current - digit, 10)
    if (step === 0) return
    target.current += step
    if (reduceMotion) {
      position.jump(target.current)
      return
    }
    // Not stopped on cleanup: the next change picks up from wherever this one is.
    animate(position, target.current, {
      type: "spring",
      duration,
      bounce: 0,
    })
  }, [digit, value, duration, position, reduceMotion])

  return (
    // The padding gives the fade room outside the digit, and the negative margin takes that room back.
    <span className="relative -mx-[0.06em] -my-[0.1em] inline-block overflow-clip px-[0.06em] py-[0.1em] mask-y-from-82% mask-y-to-100%">
      <span className="invisible">0</span>
      {DIGITS.map((glyph) => (
        <Glyph key={glyph} glyph={glyph} position={position} />
      ))}
    </span>
  )
}

/** A number whose digits roll to the next value. */
function NumberTicker({
  value,
  format,
  locale = "en-US",
  from,
  duration = 0.6,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  /** The number to show. Change it and the digits roll. */
  value: number
  /** Options for `Intl.NumberFormat`: currency, percent, compact, decimals. */
  format?: Intl.NumberFormatOptions
  /** Language of the separators and symbols. */
  locale?: string
  /** Show this number first, then roll to `value` once it scrolls into view. */
  from?: number
  /** How long a roll takes, in seconds. */
  duration?: number
}) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.8 })
  const reduceMotion = useReducedMotion()
  const formatter = new Intl.NumberFormat(locale, format)
  const shown = from !== undefined && !inView ? from : value

  return (
    <span
      data-slot="number-ticker"
      className={cn(
        "inline-flex items-baseline leading-[1.2] whitespace-pre tabular-nums",
        className
      )}
      {...props}
    >
      <span className="sr-only">{formatter.format(value)}</span>
      <span ref={ref} aria-hidden className="inline-flex items-baseline">
        <AnimatePresence initial={false}>
          {splitNumber(shown, formatter).map(({ key, char, digit }) => (
            <motion.span
              key={key}
              className="inline-flex justify-end"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "auto", opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
            >
              {digit ? (
                <Wheel digit={Number(char)} value={shown} duration={duration} />
              ) : (
                // A box with only a plain space in it is not drawn, so "20 min" would read "20min".
                char.replaceAll(" ", "\u00a0")
              )}
            </motion.span>
          ))}
        </AnimatePresence>
      </span>
    </span>
  )
}

export { NumberTicker }
