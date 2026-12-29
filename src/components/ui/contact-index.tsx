"use client"

import * as React from "react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

const ALPHABET = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"]
/** The letter a name stands under. Accents don't count, and anything else goes under #. */
const letterOf = (name: string) => {
  const first = name.normalize("NFD").trim()[0]?.toUpperCase() ?? "#"
  return ALPHABET.includes(first) ? first : "#"
}

/** A list under letters that stay in view, with a rail of letters to press, drag along or walk with the arrow keys. */
function ContactIndex<Item extends { id: string }>({
  label,
  items,
  getName,
  renderItem,
  viewClassName,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** What the list holds, for screen readers. */
  label: string
  items: Item[]
  /** The word an entry is sorted by, such as the family name. */
  getName: (item: Item) => string
  renderItem: (item: Item) => React.ReactNode
  /** Classes for the scrolling part, such as its height. */
  viewClassName?: string
}) {
  const calm = useReducedMotion()
  const view = React.useRef<HTMLDivElement>(null)
  const rail = React.useRef<HTMLDivElement>(null)
  const sorted = [...items].sort((a, b) => getName(a).localeCompare(getName(b), "en-US"))
  const groups = new Map<string, Item[]>()
  for (const item of sorted) {
    const letter = letterOf(getName(item))
    groups.set(letter, [...(groups.get(letter) ?? []), item])
  }
  const used = [...groups.keys()]
  const letters = groups.has("#") ? [...ALPHABET, "#"] : ALPHABET
  const [active, setActive] = React.useState(used[0])
  // A letter somebody chose stays marked until they scroll themselves, even when the list ends before it reaches the top.
  const chosen = React.useRef(false)
  const [held, setHeld] = React.useState<number | null>(null)

  /** The letter itself, or the next one that has entries. */
  const nearest = (index: number) => letters.slice(index).find((letter) => groups.has(letter)) ?? used[used.length - 1]
  const go = (letter: string, smooth: boolean) => {
    const section = view.current?.querySelector<HTMLElement>(`[data-letter="${letter}"]`)
    if (!section || !view.current) return
    chosen.current = true
    setActive(letter)
    view.current.scrollTo({ top: section.offsetTop, behavior: smooth && !calm ? "smooth" : "auto" })
  }
  const drag = (event: React.PointerEvent) => {
    const box = rail.current!.getBoundingClientRect()
    const index = Math.min(letters.length - 1, Math.max(0, Math.floor(((event.clientY - box.top) / box.height) * letters.length)))
    setHeld(index)
    go(nearest(index), false)
  }

  return (
    <div data-slot="contact-index" className={cn("relative flex w-full min-w-0 overflow-hidden rounded-xl bg-card text-sm shadow-raised ring-1 ring-foreground/10", className)} {...props}>
      <div
        ref={view}
        role="region"
        aria-label={label}
        tabIndex={0}
        onWheel={() => (chosen.current = false)}
        onPointerDown={() => (chosen.current = false)}
        onKeyDown={() => (chosen.current = false)}
        onScroll={(event) => {
          if (chosen.current) return
          const top = event.currentTarget.scrollTop + 8
          const sections = [...event.currentTarget.querySelectorAll<HTMLElement>("[data-letter]")]
          const now = sections.filter((section) => section.offsetTop <= top).pop() ?? sections[0]
          if (now) setActive(now.dataset.letter!)
        }}
        className={cn("relative h-80 min-w-0 flex-1 overflow-y-auto overscroll-contain outline-none [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset", viewClassName)}
      >
        {[...groups].map(([letter, members]) => (
          <section key={letter} data-letter={letter} aria-label={letter} className="grid grid-cols-[3rem_minmax(0,1fr)] border-b last:border-b-0">
            <h3 className={cn("sticky top-0 self-start pt-2.5 pl-4 font-heading text-lg leading-7 font-semibold transition-colors duration-200", active === letter ? "text-foreground" : "text-muted-foreground/70")}>{letter}</h3>
            <ul className="divide-y">
              {members.map((item) => (
                <li key={item.id} className="min-w-0 py-2.5 pr-3">
                  {renderItem(item)}
                </li>
              ))}
            </ul>
          </section>
        ))}
        {!items.length && <p className="p-8 text-center text-muted-foreground">Nobody here yet.</p>}
      </div>

      <div
        ref={rail}
        role="slider"
        aria-label={`Jump in ${label}`}
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={Math.max(0, used.length - 1)}
        aria-valuenow={Math.max(0, used.indexOf(active))}
        aria-valuetext={active}
        tabIndex={0}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          drag(event)
        }}
        onPointerMove={(event) => held !== null && drag(event)}
        onPointerUp={() => setHeld(null)}
        onPointerCancel={() => setHeld(null)}
        onKeyDown={(event) => {
          const at = used.indexOf(active)
          const next = { ArrowDown: at + 1, ArrowRight: at + 1, ArrowUp: at - 1, ArrowLeft: at - 1, Home: 0, End: used.length - 1 }[event.key]
          if (next === undefined) return
          event.preventDefault()
          if (used[next]) go(used[next], true)
        }}
        className="my-2 flex w-8 shrink-0 cursor-pointer touch-none flex-col border-l text-[0.625rem] font-medium outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
      >
        {letters.map((letter, index) => {
          const distance = held === null ? 9 : Math.abs(index - held)
          const lean = distance < 4 ? (Math.cos((distance / 4) * Math.PI) + 1) / 2 : 0
          return (
            <span
              key={letter}
              aria-hidden
              style={{ transform: `translateX(${lean * -12}px) scale(${1 + lean * 0.35})` }}
              className={cn(
                "flex min-h-0 flex-1 items-center justify-center leading-none transition-[transform,color] duration-150 ease-out motion-reduce:transform-none!",
                letter === active ? "text-brand" : groups.has(letter) ? "text-foreground" : "text-muted-foreground/40"
              )}
            >
              {letter}
            </span>
          )
        })}
      </div>
      {held !== null && (
        <span aria-hidden className="pointer-events-none absolute top-1/2 right-16 flex size-14 -translate-y-1/2 items-center justify-center rounded-lg bg-popover font-heading text-3xl font-semibold shadow-floating ring-1 ring-foreground/10">
          {nearest(held)}
        </span>
      )}
    </div>
  )
}

export { ContactIndex }
