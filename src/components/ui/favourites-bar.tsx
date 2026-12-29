"use client"

import * as React from "react"
import { ChevronDownIcon, XIcon } from "lucide-react"
import { AnimatePresence, Reorder } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type Favourite = {
  id: string
  label: string
  icon?: React.ReactNode
}

const chip =
  "flex h-7 max-w-44 items-center gap-1.5 rounded-md px-2 text-[0.8rem] font-medium whitespace-nowrap [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5"
const GAP = 2

/**
 * How many of the saved pages fit. A hidden copy of the row is measured, so nothing jumps while it is worked out.
 */
function useFit(items: Favourite[]) {
  const root = React.useRef<HTMLDivElement>(null)
  const copy = React.useRef<HTMLDivElement>(null)
  const [fit, setFit] = React.useState(items.length)

  React.useLayoutEffect(() => {
    const row = root.current
    const hidden = copy.current
    if (!row || !hidden) return
    const measure = () => {
      const widths = [...hidden.children].map((child) => (child as HTMLElement).offsetWidth)
      const more = widths.pop() ?? 0
      const room = row.clientWidth
      const all = widths.reduce((sum, width) => sum + width + GAP, -GAP)
      if (all <= room) return setFit(widths.length)
      let used = more
      let count = 0
      for (const width of widths) {
        used += width + GAP
        if (used > room) break
        count++
      }
      setFit(count)
    }
    measure()
    const sizes = new ResizeObserver(measure)
    sizes.observe(row)
    sizes.observe(hidden)
    return () => sizes.disconnect()
  }, [items])

  return { root, copy, fit }
}

/** A bar of saved pages. Drag them into order, or hold Alt and press an arrow key. What does not fit waits in a menu. */
function FavouritesBar({
  items,
  onItemsChange,
  value,
  onValueChange,
  empty = "Nothing saved yet",
  label = "Favourites",
  className,
  ...props
}: Omit<React.ComponentProps<"nav">, "children"> & {
  items: Favourite[]
  /** Called after a move and after one is taken away. */
  onItemsChange: (items: Favourite[]) => void
  /** The open page. */
  value?: string
  onValueChange?: (id: string) => void
  /** Said when the bar is empty. */
  empty?: React.ReactNode
  /** Names the bar for screen readers. */
  label?: string
}) {
  const { root, copy, fit } = useFit(items)
  const [message, setMessage] = React.useState("")
  const dragged = React.useRef(false)
  const calm = useReducedMotion()
  const shown = items.slice(0, fit)
  const rest = items.slice(fit)

  const remove = (item: Favourite) => {
    onItemsChange(items.filter((other) => other.id !== item.id))
    setMessage(`${item.label} is no longer in the bar.`)
  }

  function move(index: number, by: number) {
    const to = index + by
    if (to < 0 || to >= shown.length) return
    const next = [...items]
    next.splice(to, 0, ...next.splice(index, 1))
    onItemsChange(next)
    setMessage(`${items[index].label} is now number ${to + 1} of ${items.length}.`)
  }

  return (
    <nav data-slot="favourites-bar" aria-label={label} className={cn("relative min-w-0 text-sm", className)} {...props}>
      <span role="status" className="sr-only">{message}</span>
      <div ref={root} className="flex h-8 min-w-0 items-center overflow-hidden" style={{ gap: GAP }}>
        <Reorder.Group
          axis="x"
          values={shown}
          onReorder={(next) => onItemsChange([...next, ...rest])}
          className="flex min-w-0 items-center"
          style={{ gap: GAP }}
        >
          <AnimatePresence initial={false}>
            {shown.map((item, index) => (
              <Reorder.Item
                key={item.id}
                value={item}
                initial={calm ? { opacity: 0 } : { opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                transition={calm ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 38 }}
                whileDrag={{ zIndex: 2 }}
                onDragStart={() => (dragged.current = true)}
                onDragEnd={() => setTimeout(() => (dragged.current = false))}
                className="group/favourite relative shrink-0"
              >
                <button
                  type="button"
                  data-slot="favourites-bar-item"
                  aria-current={item.id === value ? "page" : undefined}
                  aria-keyshortcuts="Alt+ArrowLeft Alt+ArrowRight Delete"
                  onClick={() => !dragged.current && onValueChange?.(item.id)}
                  onKeyDown={(event) => {
                    if (event.altKey && event.key === "ArrowLeft") move(index, -1)
                    else if (event.altKey && event.key === "ArrowRight") move(index, 1)
                    else if (event.key === "Delete") remove(item)
                    else return
                    event.preventDefault()
                  }}
                  className={cn(
                    chip,
                    "cursor-default bg-(--favourites-surface,var(--background)) text-muted-foreground outline-none transition-colors duration-150 hover:bg-foreground/6 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset active:cursor-grabbing aria-[current]:bg-foreground/8 aria-[current]:text-foreground"
                  )}
                >
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </button>
              </Reorder.Item>
            ))}
          </AnimatePresence>
        </Reorder.Group>
        {rest.length ? (
          <DropdownMenu>
            <DropdownMenuTrigger
              data-slot="favourites-bar-more"
              className={cn(chip, "shrink-0 text-muted-foreground outline-none hover:bg-foreground/6 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset data-popup-open:bg-foreground/8 data-popup-open:text-foreground")}
            >
              {rest.length} more
              <ChevronDownIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-52">
              {rest.map((item) => (
                <DropdownMenuItem key={item.id} onClick={() => onValueChange?.(item.id)} onKeyDown={(event) => event.key === "Delete" && remove(item)} className="py-1.5 pr-1.5">
                  {item.icon}
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  <span
                    aria-hidden
                    title={`Take ${item.label} out of the bar`}
                    onClick={(event) => {
                      event.stopPropagation()
                      remove(item)
                    }}
                    className="flex size-6 items-center justify-center rounded-sm text-muted-foreground hover:bg-foreground/10"
                  >
                    <XIcon className="size-3.5" />
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : null}
        {!items.length ? <span className="px-2 text-[0.8rem] text-muted-foreground">{empty}</span> : null}
      </div>
      <div ref={copy} aria-hidden inert className="pointer-events-none invisible absolute top-0 left-0 flex h-0 w-max overflow-hidden">
        {items.map((item) => (
          <span key={item.id} className={chip}>
            {item.icon}
            <span className="truncate">{item.label}</span>
          </span>
        ))}
        <span className={chip}>
          {items.length} more
          <ChevronDownIcon />
        </span>
      </div>
    </nav>
  )
}

export { FavouritesBar, type Favourite }
