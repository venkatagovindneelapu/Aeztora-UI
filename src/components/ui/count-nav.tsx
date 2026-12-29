"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { NumberTicker } from "@/components/ui/number-ticker"

type CountNavContextValue = {
  value: string | undefined
  select: (value: string) => void
  total: number | undefined
  marker: string
}

const CountNavContext = React.createContext<CountNavContextValue | null>(null)

/** A side list whose numbers are alive. */
function CountNav({
  value,
  defaultValue,
  onValueChange,
  total,
  label = "Lists",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"nav">, "defaultValue"> & {
  /** The open page. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** With a total, a bar behind each row shows its share. */
  total?: number
  /** Names the navigation for screen readers. */
  label?: string
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const marker = React.useId()

  function select(next: string) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  return (
    <CountNavContext value={{ value: value ?? inner, select, total, marker }}>
      <nav data-slot="count-nav" aria-label={label} className={cn("w-full min-w-0 text-sm", className)} {...props}>
        <ul className="flex flex-col gap-px">{children}</ul>
      </nav>
    </CountNavContext>
  )
}

function CountNavItem({
  value,
  count,
  icon,
  href,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "value"> & {
  /** Id of the page. */
  value: string
  /** Change it and the digits roll. What came in since the page was last open is shown in blue. */
  count: number
  icon?: React.ReactNode
  /** Makes the row a link. */
  href?: string
}) {
  const list = React.useContext(CountNavContext)
  if (!list) throw new Error("CountNavItem must be used within a CountNav.")
  const calm = useReducedMotion()
  const active = list.value === value

  // The number people saw last. It follows along while the page is open, and when things are taken away.
  const [seen, setSeen] = React.useState(count)
  if (seen !== count && (active || count < seen)) setSeen(count)
  const news = active ? 0 : Math.max(0, count - seen)

  const Tag = href ? "a" : "button"
  return (
    <li data-slot="count-nav-item" className={cn("relative", className)} {...props}>
      <Tag
        {...(href ? { href } : { type: "button" as const })}
        aria-current={active ? "page" : undefined}
        onClick={() => list.select(value)}
        className="group/count relative isolate flex h-9 w-full items-center gap-2.5 overflow-hidden rounded-lg px-2.5 text-left font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-[current]:text-foreground [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
      >
        <span aria-hidden className="absolute inset-0 -z-10 bg-foreground/4 opacity-0 transition-opacity duration-150 group-hover/count:opacity-100" />
        {active ? (
          <motion.span
            aria-hidden
            layoutId={calm ? undefined : list.marker}
            transition={{ type: "spring", stiffness: 520, damping: 40 }}
            className="absolute inset-0 -z-10 rounded-lg bg-foreground/8"
          />
        ) : null}
        {list.total ? (
          <span
            aria-hidden
            style={{ scale: `${Math.min(1, count / list.total)} 1` }}
            className="absolute inset-x-0 bottom-0 -z-10 h-0.5 origin-left bg-foreground/25 transition-[scale] duration-500 ease-out group-aria-[current]/count:bg-foreground motion-reduce:transition-none"
          />
        ) : null}
        {/* One short flash for every arrival. */}
        {news && !calm ? (
          <motion.span
            key={count}
            aria-hidden
            initial={{ opacity: 0.16 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute inset-0 -z-10 bg-brand"
          />
        ) : null}
        {icon}
        <span className="min-w-0 flex-1 truncate">{children}</span>
        <AnimatePresence initial={false}>
          {news ? (
            <motion.span
              key="news"
              initial={calm ? { opacity: 0 } : { opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex text-xs text-brand tabular-nums"
            >
              <span aria-hidden>+</span>
              <NumberTicker value={news} />
              <span className="sr-only"> new,</span>
            </motion.span>
          ) : null}
        </AnimatePresence>
        <NumberTicker value={count} className="min-w-6 justify-end text-xs text-foreground" />
      </Tag>
    </li>
  )
}

/** A small heading between two groups of rows. */
function CountNavLabel({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="count-nav-label"
      className={cn("px-2.5 pt-4 pb-1.5 text-xs font-medium text-muted-foreground first:pt-1", className)}
      {...props}
    />
  )
}

export { CountNav, CountNavItem, CountNavLabel }
