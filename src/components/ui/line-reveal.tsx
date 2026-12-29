"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "@/lib/utils"

/** Puts every word behind an edge of its own, also inside links and marks. */
function wrapWords(node: React.ReactNode): React.ReactNode {
  if (typeof node === "string" || typeof node === "number") {
    return String(node)
      .split(/(\s+)/)
      .filter(Boolean)
      .map((part, i) =>
        /^\s+$/.test(part) ? (
          " "
        ) : (
          <span
            key={i}
            data-line-word=""
            className="inline-block [text-decoration:inherit] [clip-path:inset(-0.15em_-0.3em_-0.22em)]"
          >
            <span className="inline-block origin-bottom-left [text-decoration:inherit]">{part}</span>
          </span>
        )
      )
  }
  if (Array.isArray(node)) return React.Children.map(node, wrapWords)
  if (React.isValidElement<{ children?: React.ReactNode }>(node) && node.props.children) {
    return React.cloneElement(node, undefined, wrapWords(node.props.children))
  }
  return node
}

/**
 * Text that rises into place line by line. The lines are measured where they really break,
 * so it is right on every width. Afterwards it is ordinary text that wraps as usual.
 */
function LineReveal({
  trigger = "view",
  stagger = 0.1,
  delay = 0,
  duration = 0.8,
  amount = 0.3,
  render,
  className,
  children,
  ...props
}: useRender.ComponentProps<"p"> & {
  /** Start on load, or once the text comes into view. */
  trigger?: "load" | "view"
  /** Seconds between two lines. */
  stagger?: number
  /** Seconds to wait before the first line. */
  delay?: number
  /** Seconds one line takes. */
  duration?: number
  /** How much has to be in view first, from 0 to 1. */
  amount?: number
}) {
  const ref = React.useRef<HTMLParagraphElement>(null)
  const [shown, setShown] = React.useState(false)

  React.useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (trigger === "view" && !entry.isIntersecting) return
        setShown(true)
        observer.disconnect()
      },
      { threshold: trigger === "view" ? amount : 0 }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [trigger, amount])

  React.useLayoutEffect(() => {
    const element = ref.current
    if (!element || !shown) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let line = -1
    let foot = -Infinity
    const running = [...element.querySelectorAll<HTMLElement>("[data-line-word]")].map((word) => {
      const box = word.getBoundingClientRect()
      // A word whose middle is below the last line starts a new one. Small marks and larger words stay on theirs.
      if (box.top + box.height / 2 > foot) {
        line += 1
        foot = box.bottom
      }
      return word.firstElementChild!.animate(
        [{ translate: "0 125%", rotate: "5deg" }, { translate: "0 0", rotate: "0deg" }],
        {
          duration: duration * 1000,
          delay: (delay + line * stagger) * 1000,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "backwards",
        }
      )
    })
    return () => running.forEach((animation) => animation.cancel())
  }, [shown, stagger, delay, duration])

  return useRender({
    defaultTagName: "p",
    ref,
    props: mergeProps<"p">(
      {
        className: cn(
          "text-pretty motion-safe:data-waiting:opacity-0 print:opacity-100! [@media(scripting:none)]:opacity-100!",
          className
        ),
        children: wrapWords(children),
      },
      props
    ),
    render,
    state: { slot: "line-reveal", waiting: !shown },
  })
}

export { LineReveal }
