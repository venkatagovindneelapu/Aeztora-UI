"use client"

import * as React from "react"
import { Tabs } from "@base-ui/react/tabs"
import { animate, motion, useMotionTemplate, useMotionValue } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/** Tabs whose marker stretches from one name to the next. */
function StretchTabs({ className, orientation = "horizontal", ...props }: Tabs.Root.Props) {
  return (
    <Tabs.Root
      data-slot="stretch-tabs"
      orientation={orientation}
      className={cn("group/stretch-tabs flex data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  )
}

function StretchTabsList({
  variant = "line",
  className,
  children,
  ...props
}: Tabs.List.Props & {
  /** `line` is a bar on the edge of the list. `ink` is a solid plate behind the name. */
  variant?: "line" | "ink"
}) {
  const list = React.useRef<HTMLDivElement>(null)
  const calm = useReducedMotion()
  // How far the marker is from both ends of the list. Each end has its own spring.
  const from = useMotionValue(0)
  const to = useMotionValue(0)
  const across = useMotionTemplate`inset(0px ${to}px 0px ${from}px round var(--marker-round))`
  const down = useMotionTemplate`inset(${from}px 0px ${to}px 0px round var(--marker-round))`
  const [upright, setUpright] = React.useState(false)

  React.useEffect(() => {
    const box = list.current
    if (!box) return
    const place = (jump: boolean) => {
      const tab = box.querySelector<HTMLElement>("[role=tab][data-active]")
      const tall = box.getAttribute("aria-orientation") === "vertical"
      setUpright(tall)
      if (!tab) return box.removeAttribute("data-marked")
      const start = tall ? tab.offsetTop : tab.offsetLeft
      const size = tall ? tab.offsetHeight : tab.offsetWidth
      // A row that scrolls is longer than its box, and the marker has to be as long as the row.
      const last = [...box.querySelectorAll<HTMLElement>("[role=tab]")].at(-1) ?? tab
      const whole = tall ? box.clientHeight : Math.max(box.clientWidth, last.offsetLeft + last.offsetWidth)
      const mark = box.querySelector<HTMLElement>("[data-slot=stretch-tabs-marker]")
      if (mark) mark.style.width = tall ? "" : `${whole}px`
      const next = [start, whole - start - size]
      if (jump || calm || !box.hasAttribute("data-marked")) {
        from.jump(next[0])
        to.jump(next[1])
      } else {
        const forward = next[0] > from.get()
        const quick = { type: "spring", stiffness: 520, damping: 40 } as const
        const slow = { type: "spring", stiffness: 190, damping: 25 } as const
        animate(from, next[0], forward ? slow : quick)
        animate(to, next[1], forward ? quick : slow)
      }
      box.setAttribute("data-marked", "")
      tab.scrollIntoView({ block: "nearest", inline: "nearest" })
    }
    // Sizes jump, choices spring.
    const sizes = new ResizeObserver(() => place(true))
    sizes.observe(box)
    const choices = new MutationObserver(() => place(false))
    choices.observe(box, { subtree: true, attributes: true, attributeFilter: ["data-active"] })
    return () => {
      sizes.disconnect()
      choices.disconnect()
    }
  }, [calm, from, to])

  return (
    <Tabs.List
      ref={list}
      data-slot="stretch-tabs-list"
      data-variant={variant}
      className={cn(
        "group/stretch-list relative isolate flex max-w-full [scrollbar-width:none] data-[variant=line]:[--marker-round:1px] data-[variant=ink]:[--marker-round:var(--radius-md)]",
        "group-data-[orientation=horizontal]/stretch-tabs:overflow-x-auto group-data-[orientation=vertical]/stretch-tabs:flex-col",
        variant === "line" && "shadow-[inset_0_-1px_0_var(--border)] group-data-[orientation=vertical]/stretch-tabs:shadow-[inset_1px_0_0_var(--border)]",
        className
      )}
      {...props}
    >
      {children}
      <motion.span
        aria-hidden
        data-slot="stretch-tabs-marker"
        style={{ clipPath: upright ? down : across }}
        className={cn(
          "pointer-events-none absolute opacity-0 group-data-marked/stretch-list:opacity-100",
          variant === "ink"
            ? "inset-0 -z-1 bg-primary"
            : "inset-x-0 bottom-0 h-0.5 bg-foreground group-data-[orientation=vertical]/stretch-tabs:inset-y-0 group-data-[orientation=vertical]/stretch-tabs:right-auto group-data-[orientation=vertical]/stretch-tabs:h-auto group-data-[orientation=vertical]/stretch-tabs:w-0.5"
        )}
      />
    </Tabs.List>
  )
}

function StretchTabsTab({ className, ...props }: Tabs.Tab.Props) {
  return (
    <Tabs.Tab
      data-slot="stretch-tabs-tab"
      className={cn(
        "inline-flex h-10 shrink-0 items-center gap-2 px-3 text-sm font-medium whitespace-nowrap text-muted-foreground outline-none transition-colors duration-200 select-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset data-active:text-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[orientation=vertical]/stretch-tabs:w-full group-data-[orientation=vertical]/stretch-tabs:pl-4",
        "group-data-[variant=ink]/stretch-list:h-8 group-data-[variant=ink]/stretch-list:rounded-md group-data-[variant=ink]/stretch-list:data-active:text-primary-foreground",
        "group-data-[variant=ink]/stretch-list:data-active:not-in-data-marked:bg-primary",
        className
      )}
      {...props}
    />
  )
}

/** One view. It comes in from the side the marker went to. */
function StretchTabsPanel({ className, ...props }: Tabs.Panel.Props) {
  return (
    <Tabs.Panel
      data-slot="stretch-tabs-panel"
      className={cn(
        "min-w-0 flex-1 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        // The view that leaves goes at once, or both would stand under each other for a moment.
        "data-ending-style:hidden data-hidden:hidden",
        "duration-300 ease-out motion-safe:data-[activation-direction=down]:animate-in motion-safe:data-[activation-direction=down]:fade-in-0 motion-safe:data-[activation-direction=down]:slide-in-from-bottom-4 motion-safe:data-[activation-direction=left]:animate-in motion-safe:data-[activation-direction=left]:fade-in-0 motion-safe:data-[activation-direction=left]:slide-in-from-left-6 motion-safe:data-[activation-direction=right]:animate-in motion-safe:data-[activation-direction=right]:fade-in-0 motion-safe:data-[activation-direction=right]:slide-in-from-right-6 motion-safe:data-[activation-direction=up]:animate-in motion-safe:data-[activation-direction=up]:fade-in-0 motion-safe:data-[activation-direction=up]:slide-in-from-top-4",
        className
      )}
      {...props}
    />
  )
}

export { StretchTabs, StretchTabsList, StretchTabsPanel, StretchTabsTab }
