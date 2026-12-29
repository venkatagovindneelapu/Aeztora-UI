"use client"

import * as React from "react"
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react"
import { AnimatePresence, motion, useMotionValue } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/**
 * Appears once the reader is some way down. Its edge fills with how far they are.
 * After it brought them up, it offers the way back to the line they left.
 */
function BackToTop({
  container,
  showAfter = 240,
  label = "Back to top",
  returnLabel = "Back to where you were",
  showLabel = false,
  className,
  onClick,
  ...props
}: Omit<React.ComponentProps<typeof motion.button>, "children"> & {
  /** The element that scrolls. Leave it out when that is the page itself. */
  container?: React.RefObject<HTMLElement | null>
  /** How far people have to scroll before the button shows, in pixels. */
  showAfter?: number
  /** What the button says on the way up. */
  label?: string
  /** What it says once they are up. */
  returnLabel?: string
  /** Shows the words next to the arrow. */
  showLabel?: boolean
}) {
  const [mode, setMode] = React.useState<"hidden" | "up" | "return">("hidden")
  const left = React.useRef<number | null>(null)
  const goal = React.useRef<number | null>(null)
  const progress = useMotionValue(0)
  const calm = useReducedMotion()

  React.useEffect(() => {
    const box = container?.current ?? document.documentElement
    const target: HTMLElement | Window = container?.current ?? window
    const read = () => {
      const at = box.scrollTop
      progress.set(Math.min(1, at / Math.max(1, box.scrollHeight - box.clientHeight)))
      // While the button itself is scrolling nothing changes, or it would flicker on the way.
      if (goal.current !== null) {
        if (Math.abs(at - goal.current) > 2) return
        goal.current = null
      }
      if (at > showAfter) {
        left.current = null
        setMode("up")
      } else {
        setMode(left.current === null ? "hidden" : "return")
      }
    }
    // People who take over with the wheel or a finger are in charge again.
    const take = () => {
      goal.current = null
    }
    read()
    target.addEventListener("scroll", read, { passive: true })
    target.addEventListener("wheel", take, { passive: true })
    target.addEventListener("touchmove", take, { passive: true })
    window.addEventListener("resize", read)
    return () => {
      target.removeEventListener("scroll", read)
      target.removeEventListener("wheel", take)
      target.removeEventListener("touchmove", take)
      window.removeEventListener("resize", read)
    }
  }, [container, progress, showAfter])

  const go = () => {
    const box = container?.current ?? document.documentElement
    const back = mode === "return" ? left.current : null
    goal.current = back ?? 0
    left.current = back === null ? box.scrollTop : null
    setMode(back === null ? "return" : "up")
    box.scrollTo({ top: goal.current, behavior: calm ? "auto" : "smooth" })
  }

  const back = mode === "return"
  const text = back ? returnLabel : label
  const Arrow = back ? ArrowDownIcon : ArrowUpIcon

  return (
    <AnimatePresence>
      {mode === "hidden" ? null : (
        <motion.button
          type="button"
          data-slot="back-to-top"
          data-mode={mode}
          aria-label={showLabel ? undefined : text}
          initial={calm ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={calm ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ type: "spring", stiffness: 420, damping: 32 }}
          onClick={(event) => {
            onClick?.(event)
            go()
          }}
          className={cn(
            "relative inline-flex h-10 min-w-10 items-center justify-center gap-2 overflow-hidden rounded-lg bg-popover text-sm font-medium text-popover-foreground shadow-floating outline-none hover:bg-[color-mix(in_oklab,var(--popover),var(--foreground)_6%)] focus-visible:ring-3 focus-visible:ring-ring/50",
            showLabel && "px-3",
            className
          )}
          {...props}
        >
          <svg aria-hidden className="pointer-events-none absolute inset-0 size-full fill-none">
            <rect className="size-full stroke-foreground/20" strokeWidth="2" style={{ rx: "var(--radius-lg)" }} />
            <motion.rect
              className={cn("size-full transition-[stroke] duration-200", back ? "stroke-brand" : "stroke-foreground")}
              strokeWidth="4"
              style={{ rx: "var(--radius-lg)", pathLength: progress }}
            />
          </svg>
          <span className="relative grid size-4 place-items-center overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.span
                key={mode}
                className="absolute"
                initial={calm ? { opacity: 0 } : { y: back ? -18 : 18 }}
                animate={{ y: 0, opacity: 1 }}
                exit={calm ? { opacity: 0 } : { y: back ? -18 : 18 }}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              >
                <Arrow className="size-4" />
              </motion.span>
            </AnimatePresence>
          </span>
          {showLabel ? <span aria-live="polite">{text}</span> : null}
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export { BackToTop }
