"use client"

import * as React from "react"
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type HTMLMotionProps,
} from "motion/react"
import { cn } from "@/lib/utils"

const AnimatedListContext = React.createContext<{ enterFrom: "top" | "bottom" }>(
  { enterFrom: "top" }
)

/** A list that makes room for new items and closes the gap when one leaves. */
function AnimatedList({
  enterFrom = "top",
  max,
  className,
  children,
  ...props
}: React.ComponentProps<"ul"> & {
  /** Which end new items are added to. They slide in from that side. */
  enterFrom?: "top" | "bottom"
  /** Keeps only this many items. The oldest leaves when a new one arrives. */
  max?: number
}) {
  const items = React.Children.toArray(children)
  const kept =
    max === undefined
      ? items
      : enterFrom === "top"
        ? items.slice(0, max)
        : items.slice(-max)

  return (
    <AnimatedListContext.Provider value={{ enterFrom }}>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: 0.25, ease: [0.3, 0, 0.1, 1] }}
      >
        <ul
          data-slot="animated-list"
          className={cn("-my-[calc(var(--list-gap)/2)] flex w-full flex-col [--list-gap:--spacing(2)]", className)}
          {...props}
        >
          <AnimatePresence initial={false}>{kept}</AnimatePresence>
        </ul>
      </MotionConfig>
    </AnimatedListContext.Provider>
  )
}

/** One item. It needs a stable `key`, not the position in the list. */
function AnimatedListItem({
  className,
  children,
  ...props
}: Omit<HTMLMotionProps<"li">, "children"> & { children?: React.ReactNode }) {
  const { enterFrom } = React.useContext(AnimatedListContext)

  return (
    <motion.li
      layout="position"
      data-slot="animated-list-item"
      // Only the height is cut off, and half a gap sits on both ends, so rings and shadows stay whole.
      className={cn(
        "flex shrink-0 flex-col overflow-y-clip",
        enterFrom === "top" && "justify-end"
      )}
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      {...props}
    >
      <div aria-hidden className="h-[calc(var(--list-gap)/2)] shrink-0" />
      <div
        data-slot="animated-list-item-content"
        className={cn("shrink-0", className)}
      >
        {children}
      </div>
      <div aria-hidden className="h-[calc(var(--list-gap)/2)] shrink-0" />
    </motion.li>
  )
}

export { AnimatedList, AnimatedListItem }
