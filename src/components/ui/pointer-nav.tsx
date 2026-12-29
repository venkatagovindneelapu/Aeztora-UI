"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { animate, motion, useMotionTemplate, useMotionValue } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

type PointerNavContextValue = {
  current?: string
  lit?: string
  choose: (value: string) => void
}

const PointerNavContext = React.createContext<PointerNavContextValue | null>(null)

/** How far the plate leans towards the pointer, in pixels. */
const LEAN = 7

/**
 * A row of links with one plate behind them. The plate leans after the pointer
 * and springs home to the open page when the pointer leaves.
 */
function PointerNav({
  value,
  defaultValue,
  onValueChange,
  variant = "soft",
  orientation = "horizontal",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"nav">, "defaultValue"> & {
  /** The open page. Use with `onValueChange`, or set it from your router. */
  value?: string
  /** The page that is open first. */
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** `soft` is a grey plate. `ink` fills it with the primary colour. */
  variant?: "soft" | "ink"
  orientation?: "horizontal" | "vertical"
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [over, setOver] = React.useState<string>()
  const [ready, setReady] = React.useState(false)
  const list = React.useRef<HTMLUListElement>(null)
  const calm = useReducedMotion()
  const current = value ?? inner
  const lit = over ?? current
  const upright = orientation === "vertical"

  // The plate is a full layer that is cut to size, so only its clip moves and never the layout.
  const from = useMotionValue(0)
  const to = useMotionValue(0)
  const across = useMotionTemplate`inset(0px ${to}px 0px ${from}px round var(--radius-md))`
  const down = useMotionTemplate`inset(${from}px 0px ${to}px 0px round var(--radius-md))`

  const place = React.useCallback(
    (item: HTMLElement | null | undefined, lean = 0, jump = false) => {
      const box = list.current
      if (!box || !item) return
      const start = upright ? item.offsetTop : item.offsetLeft
      const size = upright ? item.offsetHeight : item.offsetWidth
      const whole = upright ? box.offsetHeight : box.offsetWidth
      const next = [Math.max(0, start + lean), Math.max(0, whole - start - size - lean)]
      if (jump || calm) {
        from.jump(next[0])
        to.jump(next[1])
        return
      }
      // The edge in front is quick, the one behind takes its time.
      const forward = next[0] > from.get()
      const quick = { type: "spring", stiffness: 620, damping: 42 } as const
      const slow = { type: "spring", stiffness: 300, damping: 30 } as const
      animate(from, next[0], forward ? slow : quick)
      animate(to, next[1], forward ? quick : slow)
    },
    [calm, from, to, upright]
  )

  const find = React.useCallback(
    (name?: string) =>
      [...(list.current?.querySelectorAll<HTMLElement>("[data-slot=pointer-nav-item]") ?? [])].find(
        (item) => item.dataset.value === name
      ),
    []
  )

  React.useEffect(() => {
    place(find(lit))
  }, [lit, find, place])

  React.useEffect(() => {
    const box = list.current
    if (!box) return
    const observer = new ResizeObserver(() => {
      place(find(current), 0, true)
      setReady(true)
    })
    observer.observe(box)
    return () => observer.disconnect()
  }, [current, find, place])

  const context = React.useMemo(
    () => ({
      current,
      lit,
      choose: (next: string) => {
        setInner(next)
        onValueChange?.(next)
      },
    }),
    [current, lit, onValueChange]
  )

  return (
    <PointerNavContext value={context}>
      <nav data-slot="pointer-nav" className={cn("text-sm", className)} {...props}>
        <ul
          ref={list}
          data-variant={variant}
          data-orientation={orientation}
          data-ready={(ready && lit !== undefined) || undefined}
          className="group/pointer-nav relative isolate flex data-[orientation=vertical]:flex-col"
          onPointerMove={(event) => {
            if (event.pointerType !== "mouse") return
            const item = (event.target as HTMLElement).closest<HTMLElement>("[data-slot=pointer-nav-item]")
            if (!item) return
            const box = item.getBoundingClientRect()
            const share = upright
              ? (event.clientY - box.top) / box.height - 0.5
              : (event.clientX - box.left) / box.width - 0.5
            setOver(item.dataset.value)
            if (!calm) place(item, share * 2 * (upright ? LEAN / 2 : LEAN))
          }}
          onPointerLeave={() => {
            setOver(undefined)
            place(find(current))
          }}
          onFocus={(event) => {
            const item = (event.target as HTMLElement).closest<HTMLElement>("[data-slot=pointer-nav-item]")
            if (item?.matches(":focus-visible")) setOver(item.dataset.value)
          }}
          onBlur={() => setOver(undefined)}
        >
          <motion.li
            aria-hidden
            role="presentation"
            data-slot="pointer-nav-plate"
            style={{ clipPath: upright ? down : across }}
            className="pointer-events-none absolute inset-0 -z-1 bg-foreground/8 opacity-0 group-data-ready/pointer-nav:opacity-100 group-data-[variant=ink]/pointer-nav:bg-primary"
          />
          {children}
        </ul>
      </nav>
    </PointerNavContext>
  )
}

/** One link. Use `render` for your router's link or for a button. */
function PointerNavItem({
  value,
  className,
  render,
  ...props
}: useRender.ComponentProps<"a"> & {
  /** Names the page. */
  value: string
}) {
  const context = React.useContext(PointerNavContext)
  if (!context) throw new Error("PointerNavItem must sit inside <PointerNav>.")
  const { current, lit, choose } = context

  const link = useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        "aria-current": current === value ? "page" : undefined,
        onClick: () => choose(value),
        className: cn(
          "relative flex h-8 items-center gap-2 rounded-md px-3 font-medium whitespace-nowrap text-muted-foreground outline-none transition-colors duration-150 select-none focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          "data-lit:text-foreground aria-[current=page]:text-foreground",
          // When the plate is away, a line keeps the open page marked.
          "after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-200 aria-[current=page]:not-data-lit:after:scale-x-100 motion-reduce:after:transition-none",
          "group-data-[orientation=vertical]/pointer-nav:after:inset-x-auto group-data-[orientation=vertical]/pointer-nav:after:inset-y-2 group-data-[orientation=vertical]/pointer-nav:after:left-0.5 group-data-[orientation=vertical]/pointer-nav:after:h-auto group-data-[orientation=vertical]/pointer-nav:after:w-0.5",
          "group-data-[orientation=vertical]/pointer-nav:w-full group-data-[orientation=vertical]/pointer-nav:text-left",
          "group-data-[variant=ink]/pointer-nav:data-lit:text-primary-foreground",
          // Until the plate is measured the open page paints itself, so the first picture from the server is right.
          "aria-[current=page]:not-in-data-ready:bg-foreground/8 group-data-[variant=ink]/pointer-nav:aria-[current=page]:not-in-data-ready:bg-primary",
          className
        ),
      },
      props
    ),
    state: { slot: "pointer-nav-item", value, lit: lit === value },
  })

  return <li>{link}</li>
}

export { PointerNav, PointerNavItem }
