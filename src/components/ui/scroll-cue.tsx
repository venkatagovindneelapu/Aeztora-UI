"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/** The box that scrolls: the nearest one around the cue, or the page. */
function findScroller(from: HTMLElement) {
  for (let node = from.parentElement; node && node !== document.body; node = node.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(node).overflowY)) return node
  }
  return document.scrollingElement as HTMLElement
}

function Track({ calm }: { calm: boolean }) {
  return (
    <span aria-hidden className="relative block h-14 w-px overflow-hidden bg-current/25">
      <motion.span
        className="absolute inset-x-0 top-0 h-1/2 bg-current"
        initial={false}
        animate={calm ? { y: "50%" } : { y: ["-100%", "200%"] }}
        transition={calm ? { duration: 0 } : { duration: 1.5, ease: [0.6, 0, 0.3, 1], repeat: Infinity, repeatDelay: 0.5 }}
      />
    </span>
  )
}

function Mouse({ calm }: { calm: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 22 34" className="h-9 fill-none stroke-current" strokeWidth="1.5">
      <rect x="1" y="1" width="20" height="32" rx="10" />
      <motion.line
        x1="11"
        x2="11"
        y1="8"
        y2="12"
        strokeWidth="2"
        strokeLinecap="round"
        initial={false}
        animate={calm ? { y: 0 } : { y: [0, 9, 0], opacity: [1, 0, 1] }}
        transition={calm ? { duration: 0 } : { duration: 1.8, times: [0, 0.55, 1], ease: "easeInOut", repeat: Infinity, repeatDelay: 0.3 }}
      />
    </svg>
  )
}

function Arrow({ calm }: { calm: boolean }) {
  return (
    <span aria-hidden className="relative block size-8 overflow-hidden rounded-lg border border-current/30">
      {[0, 1].map((copy) => (
        <motion.span
          key={copy}
          className="absolute inset-0 flex items-center justify-center"
          initial={false}
          // Two arrows on one belt: one leaves below while the other comes in from above.
          animate={calm ? { y: copy ? "-100%" : "0%" } : { y: copy ? ["-100%", "0%"] : ["0%", "100%"] }}
          transition={calm ? { duration: 0 } : { duration: 0.5, ease: [0.6, 0, 0.2, 1], repeat: Infinity, repeatDelay: 1.3 }}
        >
          <ChevronDownIcon className="size-4" />
        </motion.span>
      ))}
    </span>
  )
}

const signs = { line: Track, mouse: Mouse, arrow: Arrow }

/**
 * Says that there is more below. A press scrolls down, and it leaves by itself once people scroll.
 * It works for the page and for any box that scrolls.
 */
function ScrollCue({
  variant = "line",
  target,
  hideAfter = 48,
  className,
  children = "Scroll",
  onClick,
  ...props
}: React.ComponentProps<"button"> & {
  /** The sign: a line with a running light, a mouse, or an arrow. */
  variant?: keyof typeof signs
  /** Where a press goes, as a selector such as `#features`. Without it, one screen down. */
  target?: string
  /** Leaves after this many px. Set to `false` to keep it. */
  hideAfter?: number | false
}) {
  const ref = React.useRef<HTMLButtonElement>(null)
  const [gone, setGone] = React.useState(false)
  const calm = useReducedMotion()
  const Sign = signs[variant]

  React.useEffect(() => {
    if (!ref.current || hideAfter === false) return
    const box = findScroller(ref.current)
    const source = box === document.scrollingElement ? window : box
    const look = () => setGone(box.scrollTop > hideAfter)
    look()
    source.addEventListener("scroll", look, { passive: true })
    return () => source.removeEventListener("scroll", look)
  }, [hideAfter])

  return (
    <button
      ref={ref}
      type="button"
      data-slot="scroll-cue"
      data-variant={variant}
      data-gone={gone ? "" : undefined}
      inert={gone}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        const behavior = calm ? "instant" : "smooth"
        const goal = target ? document.querySelector(target) : null
        if (goal) return goal.scrollIntoView({ behavior })
        const box = findScroller(event.currentTarget)
        box.scrollBy({ top: box.clientHeight * 0.92, behavior })
      }}
      className={cn(
        "inline-flex cursor-pointer flex-col items-center gap-2 rounded-md p-1 text-xs font-medium outline-none transition-[opacity,translate] duration-300 focus-visible:ring-3 focus-visible:ring-ring/50 data-gone:translate-y-2 data-gone:opacity-0 motion-reduce:translate-none",
        className
      )}
      {...props}
    >
      {children}
      <Sign calm={calm || gone} />
    </button>
  )
}

export { ScrollCue }
