"use client"

import * as React from "react"
import { animate, motion, useMotionTemplate, useMotionValue } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

type PageSection = {
  /** The id of the element on the page. */
  id: string
  title: string
}

/** The box that scrolls around an element: the nearest one, or the page. */
function scrollerOf(from: HTMLElement) {
  for (let node = from.parentElement; node && node !== document.body; node = node.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(node).overflowY) && node.scrollHeight > node.clientHeight) return node
  }
  return document.documentElement
}

/**
 * Follows the sections of a page. It finds the box that scrolls by itself.
 * `active` is the section people read now, `go` scrolls to one and marks it at once,
 * and `progress` is a motion value from 0 to 1 for the whole page.
 */
function useSections(sections: PageSection[], offset = 24) {
  const ids = sections.map((section) => section.id).join("\n")
  const [active, setActive] = React.useState(sections[0]?.id)
  const progress = useMotionValue(0)
  // The section that was asked for stays marked until the scroll ends.
  const asked = React.useRef<number | undefined>(undefined)

  React.useEffect(() => {
    const names = ids.split("\n")
    const first = document.getElementById(names[0])
    if (!first) return
    const box = scrollerOf(first)
    const target: HTMLElement | Window = box === document.documentElement ? window : box

    const read = () => {
      const long = box.scrollHeight - box.clientHeight
      progress.set(long > 0 ? Math.min(1, box.scrollTop / long) : 0)
      if (asked.current) {
        clearTimeout(asked.current)
        asked.current = window.setTimeout(() => (asked.current = undefined), 160)
        return
      }
      const top = box === document.documentElement ? 0 : box.getBoundingClientRect().top
      // The last sections can't reach the top, so near the end the reading line moves down to meet them.
      const end = long > 0 ? Math.max(0, 1 - (long - box.scrollTop) / Math.min(box.clientHeight, long)) : 0
      const line = top + box.clientHeight * (0.35 + 0.65 * end)
      const passed = names.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line + 1)
      setActive(passed.at(-1) ?? names[0])
    }
    read()
    target.addEventListener("scroll", read, { passive: true })
    window.addEventListener("resize", read)
    return () => {
      clearTimeout(asked.current)
      target.removeEventListener("scroll", read)
      window.removeEventListener("resize", read)
    }
  }, [ids, progress])

  const go = React.useCallback(
    (id: string) => {
      const section = document.getElementById(id)
      if (!section) return
      const box = scrollerOf(section)
      const top = box === document.documentElement ? 0 : box.getBoundingClientRect().top
      clearTimeout(asked.current)
      asked.current = window.setTimeout(() => (asked.current = undefined), 900)
      setActive(id)
      box.scrollTo({
        top: box.scrollTop + section.getBoundingClientRect().top - top - offset,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      })
    },
    [offset]
  )

  return { active, go, progress }
}

/** Space for one dot, in pixels. Large enough for a finger. */
const STEP = 32

/** A dot for every section, with a marker that stretches from the old one to the new one. */
function SectionDots({
  sections,
  offset = 0,
  side = "right",
  names = "hover",
  className,
  ...props
}: Omit<React.ComponentProps<"nav">, "children"> & {
  sections: PageSection[]
  /** Space to keep above a section after a jump, for a sticky header. */
  offset?: number
  /** The edge of the page it stands on. Names open away from that edge. */
  side?: "left" | "right" | "bottom"
  /** `current` also keeps the name of the open section in view. */
  names?: "hover" | "current"
}) {
  const { active, go } = useSections(sections, offset)
  const calm = useReducedMotion()
  const flat = side === "bottom"
  const index = Math.max(0, sections.findIndex((section) => section.id === active))
  const length = sections.length * STEP

  const from = useMotionValue(12)
  const to = useMotionValue(length - 20)
  const across = useMotionTemplate`inset(0px ${to}px 0px ${from}px round 4px)`
  const down = useMotionTemplate`inset(${from}px 0px ${to}px 0px round 4px)`

  React.useEffect(() => {
    const next = [index * STEP + 7, length - (index + 1) * STEP + 7]
    if (calm) {
      from.jump(next[0])
      to.jump(next[1])
      return
    }
    const forward = next[0] > from.get()
    const quick = { type: "spring", stiffness: 480, damping: 36 } as const
    const slow = { type: "spring", stiffness: 170, damping: 24 } as const
    animate(from, next[0], forward ? slow : quick)
    animate(to, next[1], forward ? quick : slow)
  }, [calm, from, index, length, to])

  return (
    <nav
      aria-label="Sections"
      data-slot="section-dots"
      data-side={side}
      className={cn("group/section-dots w-fit rounded-lg bg-popover text-sm text-popover-foreground shadow-floating ring-1 ring-foreground/10", className)}
      {...props}
    >
      <ul className="relative flex flex-col group-data-[side=bottom]/section-dots:flex-row">
        {sections.map((section, place) => {
          const open = section.id === active
          return (
            <li key={section.id} className="relative">
              <a
                href={`#${section.id}`}
                aria-current={open ? "location" : undefined}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey) return
                  event.preventDefault()
                  go(section.id)
                }}
                className="peer grid size-8 place-items-center rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span aria-hidden className={cn("size-1.5 rounded-full bg-foreground/35 transition-[scale,background-color] duration-200 in-[a:hover]:bg-foreground", open ? "opacity-0" : "in-[a:hover]:scale-150", place < index && "bg-foreground/70")} />
                <span className="sr-only">{section.title}</span>
              </a>
              <span
                aria-hidden
                data-slot="section-dots-name"
                className={cn(
                  "pointer-events-none absolute rounded-md bg-primary px-2 py-1 text-xs font-medium whitespace-nowrap text-primary-foreground opacity-0 transition-[opacity,translate] duration-200 ease-out peer-hover:translate-0 peer-hover:opacity-100 peer-focus-visible:translate-0 peer-focus-visible:opacity-100 motion-reduce:transition-none",
                  side === "right" && "top-1 right-full mr-2 translate-x-2",
                  side === "left" && "top-1 left-full ml-2 -translate-x-2",
                  flat && "bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-2 peer-hover:-translate-x-1/2 peer-focus-visible:-translate-x-1/2",
                  names === "current" && open && "translate-0 opacity-100 group-hover/section-dots:not-peer-hover:opacity-0",
                  names === "current" && open && flat && "-translate-x-1/2"
                )}
              >
                {section.title}
              </span>
            </li>
          )
        })}
        <motion.li
          aria-hidden
          role="presentation"
          style={{ clipPath: flat ? across : down }}
          className="pointer-events-none absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-foreground group-data-[side=bottom]/section-dots:inset-x-0 group-data-[side=bottom]/section-dots:top-1/2 group-data-[side=bottom]/section-dots:bottom-auto group-data-[side=bottom]/section-dots:left-0 group-data-[side=bottom]/section-dots:h-1.5 group-data-[side=bottom]/section-dots:w-auto group-data-[side=bottom]/section-dots:translate-x-0 group-data-[side=bottom]/section-dots:-translate-y-1/2"
        />
      </ul>
    </nav>
  )
}

export { SectionDots, scrollerOf, useSections, type PageSection }
