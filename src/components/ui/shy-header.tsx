"use client"

import * as React from "react"
import { animate, motion, useMotionValue, useTransform } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/** How much lower the bar gets once people leave the top, in pixels. */
const SHRINK = 12

const ShyHeaderContext = React.createContext<ReturnType<typeof useMotionValue<number>> | null>(null)

/**
 * Sticks to the top. It moves away with the page on the way down, comes back on the way up,
 * and never stops halfway. Only the bar hides. Anything in `ShyHeaderPinned` stays.
 */
function ShyHeader({
  container,
  onHiddenChange,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof motion.header>, "children"> & {
  children?: React.ReactNode
  /** The element that scrolls. Leave it out when that is the page itself. */
  container?: React.RefObject<HTMLElement | null>
  /** Tells you when the bar went away or came back. */
  onHiddenChange?: (hidden: boolean) => void
}) {
  const root = React.useRef<HTMLElement>(null)
  const y = useMotionValue(0)
  const calm = useReducedMotion()
  const report = React.useEffectEvent((hidden: boolean) => onHiddenChange?.(hidden))

  React.useEffect(() => {
    const header = root.current
    if (!header) return
    const box = container?.current ?? document.documentElement
    const target: HTMLElement | Window = container?.current ?? window
    const height = () => header.querySelector<HTMLElement>("[data-slot=shy-header-bar]")?.offsetHeight ?? header.offsetHeight
    let last = box.scrollTop
    let timer = 0
    let running: { stop: () => void } | undefined
    let hidden = false

    const settle = (away: boolean) => {
      const shown = -Math.min(Math.max(0, box.scrollTop), SHRINK)
      const goal = away ? -height() : shown
      running?.stop()
      if (calm) y.jump(goal)
      else running = animate(y, goal, { type: "spring", stiffness: 380, damping: 38 })
      header.toggleAttribute("data-hidden", away)
      if (away !== hidden) report((hidden = away))
    }

    const read = () => {
      const at = Math.max(0, Math.min(box.scrollTop, box.scrollHeight - box.clientHeight))
      const moved = at - last
      last = at
      if (!moved) return
      header.toggleAttribute("data-scrolled", at > SHRINK)
      clearTimeout(timer)
      if (header.matches(":focus-within") && header.querySelector(":focus-visible")) return settle(false)
      if (calm) {
        if (Math.abs(moved) > 4) settle(moved > 0 && at > height())
        return
      }
      // The bar moves with the page, pixel for pixel, and finishes the move once the scroll rests.
      running?.stop()
      const shown = -Math.min(at, SHRINK)
      y.set(Math.max(-Math.min(height(), at), Math.min(shown, y.get() - moved)))
      timer = window.setTimeout(() => settle(at > height() && y.get() < -height() / 2), 120)
    }
    const show = () => settle(false)

    read()
    target.addEventListener("scroll", read, { passive: true })
    header.addEventListener("focusin", show)
    return () => {
      clearTimeout(timer)
      running?.stop()
      target.removeEventListener("scroll", read)
      header.removeEventListener("focusin", show)
    }
  }, [calm, container, y])

  return (
    <ShyHeaderContext value={y}>
      <motion.header
        ref={root}
        data-slot="shy-header"
        style={{ y }}
        className={cn(
          "group/shy-header sticky top-0 z-20 border-b border-transparent bg-background transition-[border-color,box-shadow] duration-200 data-scrolled:border-border data-scrolled:shadow-raised",
          className
        )}
        {...props}
      >
        {children}
      </motion.header>
    </ShyHeaderContext>
  )
}

/** The part that hides. Its content keeps to the middle while the bar gets lower. */
function ShyHeaderBar({ className, children, ...props }: React.ComponentProps<"div">) {
  const y = React.useContext(ShyHeaderContext)
  if (!y) throw new Error("ShyHeaderBar must sit inside <ShyHeader>.")
  const inner = useTransform(y, [-SHRINK, 0], [SHRINK / 2, 0])

  return (
    <div data-slot="shy-header-bar" className={cn("h-16 overflow-hidden px-4", className)} {...props}>
      <motion.div style={{ y: inner }} className="flex h-full items-center gap-3">
        {children}
      </motion.div>
    </div>
  )
}

/** A row under the bar that never leaves: filters, tabs or a search field. */
function ShyHeaderPinned({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="shy-header-pinned"
      className={cn("flex min-h-11 items-center gap-2 border-t bg-background px-4", className)}
      {...props}
    />
  )
}

export { ShyHeader, ShyHeaderBar, ShyHeaderPinned }
