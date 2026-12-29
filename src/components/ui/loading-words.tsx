"use client"

import * as React from "react"
import { AnimatePresence, motion, useInView } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

function mix(words: string[]) {
  const rest = [...words]
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[rest[i], rest[j]] = [rest[j], rest[i]]
  }
  return rest
}

/**
 * Lines for a wait of unknown length. Every line is used once. After the last one a plain sentence stays,
 * because a joke that comes back tells people nothing is moving.
 */
function LoadingWords({
  words,
  last = "Still working on it",
  interval = 2400,
  shuffle = true,
  mark = true,
  label = "Loading",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** The lines. The first one always comes first, the rest in a new order each time. */
  words: string[]
  /** Stays when all lines have been used. */
  last?: string
  /** Milliseconds for each line. */
  interval?: number
  /** Turn it off to keep your own order. */
  shuffle?: boolean
  /** The small mark in front of the line. */
  mark?: boolean
  /** What screen readers hear, once, instead of every line. */
  label?: string
}) {
  const calm = useReducedMotion()
  const root = React.useRef<HTMLDivElement>(null)
  const inView = useInView(root)
  const queue = React.useRef<string[] | null>(null)
  const [turn, setTurn] = React.useState(0)
  const [text, setText] = React.useState(words[0] ?? last)
  const over = turn >= words.length

  React.useEffect(() => {
    if (!inView || over) return
    const timer = setTimeout(() => {
      // Mixed on the first change, not while drawing, so the server and the browser start with the same line.
      queue.current ??= shuffle ? mix(words.slice(1)) : words.slice(1)
      setText(queue.current[turn] ?? last)
      setTurn(turn + 1)
    }, interval)
    return () => clearTimeout(timer)
  }, [turn, inView, over, interval, shuffle, words, last])

  return (
    <div ref={root} data-slot="loading-words" data-over={over || undefined} className={cn("flex min-w-0 items-center gap-[0.7em] text-sm", className)} {...props}>
      <span role="status" className="sr-only">
        {over ? last : label}
      </span>
      {mark ? (
        <span aria-hidden data-slot="loading-words-mark" className="relative size-[0.65em] shrink-0">
          {/* Turns a quarter with every line, so the mark and the words belong together. */}
          <motion.span
            className="absolute inset-0 bg-current"
            initial={false}
            animate={calm ? { opacity: 1 } : { rotate: turn * 90, borderRadius: turn % 2 ? "50%" : "0%" }}
            transition={{ type: "spring", stiffness: 160, damping: 16 }}
          />
        </span>
      ) : null}
      <span aria-hidden className="relative min-w-0 flex-1 overflow-hidden py-[0.1em]">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={text}
            className="block truncate"
            initial={calm ? { opacity: 0 } : { y: "110%" }}
            animate={calm ? { opacity: 1 } : { y: 0 }}
            exit={calm ? { opacity: 0 } : { y: "-110%" }}
            transition={calm ? { duration: 0.4 } : { type: "spring", stiffness: 220, damping: 26 }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  )
}

export { LoadingWords }
