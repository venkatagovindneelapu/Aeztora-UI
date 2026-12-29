"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { TriangleAlertIcon } from "lucide-react"

/** Column ids, each with its card ids in order. */
type KanbanValue = Record<string, string[]>

type KanbanMove = {
  /** The card that moved. */
  id: string
  from: string
  to: string
  /** Its new place in the column, counted from 0. */
  index: number
}

type Drag = {
  id: string
  label: string
  by: "pointer" | "keyboard"
  from: string
  fromIndex: number
  to: string
  /** Place among the other cards of the target column. */
  index: number
  height: number
  /** Set once the card is let go and slides to its slot. */
  ending?: "drop" | "cancel"
}

type KanbanContextValue = {
  value: KanbanValue
  drag: Drag | null
  hintId: string
  onCardPointerDown: (event: React.PointerEvent<HTMLElement>, id: string, label: string) => void
  onCardKeyDown: (event: React.KeyboardEvent<HTMLElement>, id: string, label: string) => void
  onCardBlur: () => void
}

const KanbanContext = React.createContext<KanbanContextValue | null>(null)
const KanbanColumnContext = React.createContext("")

function useKanban() {
  const context = React.useContext(KanbanContext)
  if (!context) throw new Error("Kanban parts must be used inside <Kanban>.")
  return context
}

const CONTROLS = "a,button,input,select,textarea,[contenteditable],[data-no-drag]"
const EDGE = 48

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * A board of columns and cards. Drag with a mouse, press and hold on a touch screen,
 * or focus a card and use Space and the arrow keys.
 */
function Kanban({
  value,
  onValueChange,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  /** Column ids, each with its card ids in order. */
  value: KanbanValue
  /** Called once, when a card lands in a new place. */
  onValueChange: (value: KanbanValue, move: KanbanMove) => void
}) {
  const hintId = React.useId()
  const rootRef = React.useRef<HTMLDivElement>(null)
  const ghost = React.useRef<HTMLElement | null>(null)
  const live = React.useRef<Drag | null>(null)
  const stopTracking = React.useRef<(() => void) | null>(null)
  const before = React.useRef(new Map<Element, DOMRect>())
  const gliding = React.useRef(new Map<Element, Animation>())
  const refocus = React.useRef<string | null>(null)
  const [drag, setDrag] = React.useState<Drag | null>(null)
  const [message, setMessage] = React.useState("")

  const all = (selector: string, root: ParentNode | null = rootRef.current) =>
    root ? [...root.querySelectorAll<HTMLElement>(selector)] : []
  const columnElements = () => all("[data-slot=kanban-column]")
  const restingCards = (root?: ParentNode) =>
    all("[data-slot=kanban-card]:not([data-dragging])", root)
  const nameOf = (column: string) =>
    columnElements().find((element) => element.dataset.value === column)
      ?.ariaLabel ?? column

  function update(next: Drag | null) {
    live.current = next
    setDrag(next)
  }

  function moveTo(to: string, index: number) {
    const current = live.current
    if (!current || (current.to === to && current.index === index)) return
    before.current = new Map(
      restingCards().map((card) => [card, card.getBoundingClientRect()])
    )
    update({ ...current, to, index })
    const total =
      value[to].filter((id) => id !== current.id).length + 1
    setMessage(
      `${current.label}: ${nameOf(to)}, position ${index + 1} of ${total}.`
    )
  }

  function lift(
    card: HTMLElement,
    id: string,
    label: string,
    by: Drag["by"]
  ) {
    const from = Object.keys(value).find((column) => value[column].includes(id))
    if (!from) return
    const box = card.getBoundingClientRect()
    const copy = card.cloneNode(true) as HTMLElement
    copy.removeAttribute("tabindex")
    copy.removeAttribute("id")
    copy.inert = true
    copy.dataset.lifted = by
    Object.assign(copy.style, {
      position: "fixed",
      top: "0",
      left: "0",
      width: `${box.width}px`,
      height: `${box.height}px`,
      transform: `translate(${box.left}px, ${box.top}px)`,
    })
    document.body.append(copy)
    ghost.current = copy
    const fromIndex = value[from].indexOf(id)
    update({ id, label, by, from, fromIndex, to: from, index: fromIndex, height: box.height })
    setMessage(
      `Picked up ${label}. ${nameOf(from)}, position ${fromIndex + 1} of ${value[from].length}.`
    )
  }

  function letGo(ending: "drop" | "cancel") {
    const current = live.current
    if (!current || current.ending) return
    stopTracking.current?.()
    before.current = new Map(
      restingCards().map((card) => [card, card.getBoundingClientRect()])
    )
    update(
      ending === "drop"
        ? { ...current, ending }
        : { ...current, ending, to: current.from, index: current.fromIndex }
    )
    setMessage(
      ending === "drop"
        ? `Dropped ${current.label} in ${nameOf(current.to)}, position ${current.index + 1}.`
        : `Cancelled. ${current.label} is back where it was.`
    )
  }

  function finish() {
    const current = live.current
    ghost.current?.remove()
    ghost.current = null
    update(null)
    if (!current) return
    const { id, from, fromIndex, to, index, by, ending } = current
    if (by === "keyboard") refocus.current = id
    if (ending !== "drop" || (from === to && fromIndex === index)) return
    const next = { ...value, [from]: value[from].filter((card) => card !== id) }
    next[to] = [...next[to].slice(0, index), id, ...next[to].slice(index)]
    onValueChange(next, { id, from, to, index })
  }

  /* After every change of place: neighbours glide out of the way, and the lifted card follows its slot. */
  const settle = React.useEffectEvent(() => {
    const duration = calm() ? 0 : 180
    for (const [card, old] of before.current) {
      gliding.current.get(card)?.cancel()
      const box = card.getBoundingClientRect()
      const x = old.left - box.left
      const y = old.top - box.top
      if (x || y)
        gliding.current.set(
          card,
          card.animate(
            [{ transform: `translate(${x}px, ${y}px)` }, { transform: "none" }],
            { duration, easing: "cubic-bezier(0.2, 0, 0, 1)" }
          )
        )
    }
    before.current = new Map()

    const current = live.current
    const copy = ghost.current
    if (!current || !copy || (current.by === "pointer" && !current.ending)) return
    const [slot] = all("[data-slot=kanban-slot]")
    if (!slot) {
      setTimeout(finish)
      return
    }
    if (current.by === "keyboard")
      slot.scrollIntoView({ block: "nearest", inline: "nearest" })
    const box = slot.getBoundingClientRect()
    const from = getComputedStyle(copy).transform
    const to = `translate(${box.left}px, ${box.top}px)`
    copy.style.transform = to
    const slide = copy.animate([{ transform: from }, { transform: to }], {
      duration,
      easing: "cubic-bezier(0.2, 0, 0, 1)",
    })
    if (current.ending) slide.onfinish = finish
  })

  React.useLayoutEffect(() => {
    if (drag) settle()
  }, [drag])

  React.useEffect(() => {
    if (drag || !refocus.current) return
    const id = CSS.escape(refocus.current)
    refocus.current = null
    rootRef.current
      ?.querySelector<HTMLElement>(`[data-slot=kanban-card][data-value="${id}"]`)
      ?.focus({ preventScroll: true })
  }, [drag, value])

  React.useEffect(
    () => () => {
      stopTracking.current?.()
      ghost.current?.remove()
    },
    []
  )

  /* A finger that holds a card must not scroll the page. Only a non-passive listener can stop that. */
  React.useEffect(() => {
    const root = rootRef.current
    const hold = (event: TouchEvent) => {
      if (live.current?.by === "pointer") event.preventDefault()
    }
    root?.addEventListener("touchmove", hold, { passive: false })
    return () => root?.removeEventListener("touchmove", hold)
  }, [])

  /* The slot goes where the lifted card overlaps most: its leading edge has to pass a neighbour's middle. */
  function aim(left: number, top: number) {
    const current = live.current
    const copy = ghost.current
    if (!current || !copy) return
    const centre = left + copy.offsetWidth / 2
    const distance = (element: Element) => {
      const box = element.getBoundingClientRect()
      const x = Math.max(box.left - centre, 0, centre - box.right)
      const y = Math.max(box.top - top - 20, 0, top + 20 - box.bottom)
      return Math.hypot(x, y)
    }
    const [column] = columnElements().sort((a, b) => distance(a) - distance(b))
    const list = column?.querySelector<HTMLElement>("[data-slot=kanban-list]")
    const to = column?.dataset.value
    if (!list || !to) return
    const listTop = list.getBoundingClientRect().top - list.scrollTop
    const bottom = top + copy.offsetHeight
    const index = restingCards(list).filter((card, position) => {
      const middle = listTop + card.offsetTop + card.offsetHeight / 2
      if (current.to !== to) return (top + bottom) / 2 > middle
      return (position < current.index ? top : bottom) > middle
    }).length
    moveTo(to, index)
  }

  function onCardPointerDown(
    event: React.PointerEvent<HTMLElement>,
    id: string,
    label: string
  ) {
    const card = event.currentTarget
    const target = event.target as Element
    const control = target.closest(CONTROLS)
    if (event.button !== 0 || live.current || (control && card.contains(control))) return

    const touch = event.pointerType === "touch"
    const start = { x: event.clientX, y: event.clientY }
    const box = card.getBoundingClientRect()
    const grab = { x: start.x - box.left, y: start.y - box.top }
    let point = start
    let frame = 0

    const place = () => {
      const left = point.x - grab.x
      const top = point.y - grab.y
      if (ghost.current)
        ghost.current.style.transform = `translate(${left}px, ${top}px)`
      aim(left, top)
    }

    /* Scrolls the board, or a long column, while the card is held near an edge. */
    const autoScroll = () => {
      const push = (at: number, start: number, end: number) =>
        at < start + EDGE ? at - start - EDGE : at > end - EDGE ? at - end + EDGE : 0
      const root = rootRef.current
      if (root) {
        const board = root.getBoundingClientRect()
        const list = all("[data-slot=kanban-list]").find(
          (element) => element.scrollHeight > element.clientHeight && element.matches(":has([data-slot=kanban-slot])")
        )
        const lane = list?.getBoundingClientRect()
        const x = push(point.x, board.left, board.right)
        const y = lane ? push(point.y, lane.top, lane.bottom) : 0
        const was = [root.scrollLeft, list?.scrollTop]
        if (x) root.scrollLeft += Math.max(-12, Math.min(12, x / 4))
        if (y && list) list.scrollTop += Math.max(-12, Math.min(12, y / 4))
        if (was[0] !== root.scrollLeft || was[1] !== list?.scrollTop) place()
      }
      frame = requestAnimationFrame(autoScroll)
    }

    const begin = () => {
      lift(card, id, label, "pointer")
      place()
      frame = requestAnimationFrame(autoScroll)
    }
    const hold = touch ? window.setTimeout(begin, 220) : 0

    const onMove = (move: PointerEvent) => {
      if (move.pointerId !== event.pointerId) return
      point = { x: move.clientX, y: move.clientY }
      if (live.current) return place()
      const travelled = Math.hypot(point.x - start.x, point.y - start.y)
      if (touch && travelled > 8) stopTracking.current?.()
      else if (!touch && travelled > 4) begin()
    }
    const onUp = () => {
      if (!live.current) return stopTracking.current?.()
      /* The click that follows a drag belongs to the drag, not to the card. */
      const swallow = (click: MouseEvent) => {
        click.preventDefault()
        click.stopPropagation()
      }
      window.addEventListener("click", swallow, { capture: true, once: true })
      setTimeout(() => window.removeEventListener("click", swallow, true))
      letGo("drop")
    }
    const onCancel = () => (live.current ? letGo("cancel") : stopTracking.current?.())
    const onKey = (key: KeyboardEvent) => {
      if (key.key === "Escape" && live.current) {
        key.preventDefault()
        letGo("cancel")
      }
    }
    const onMenu = (menu: Event) => menu.preventDefault()

    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    window.addEventListener("pointercancel", onCancel)
    window.addEventListener("keydown", onKey, true)
    if (touch) window.addEventListener("contextmenu", onMenu)
    stopTracking.current = () => {
      window.clearTimeout(hold)
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onCancel)
      window.removeEventListener("keydown", onKey, true)
      window.removeEventListener("contextmenu", onMenu)
      stopTracking.current = null
    }
  }

  function onCardKeyDown(
    event: React.KeyboardEvent<HTMLElement>,
    id: string,
    label: string
  ) {
    if (event.target !== event.currentTarget) return
    const current = live.current
    if (!current) {
      if (event.key !== " ") return
      event.preventDefault()
      lift(event.currentTarget, id, label, "keyboard")
      return
    }
    if (current.by !== "keyboard" || current.ending) return
    const order = columnElements().map((column) => column.dataset.value ?? "")
    const others = (column: string) =>
      value[column].filter((card) => card !== id).length
    const { to, index } = current
    const sideways = (step: number) => {
      const next = order[order.indexOf(to) + step]
      if (next) moveTo(next, Math.min(index, others(next)))
    }
    const keys: Record<string, () => void> = {
      ArrowUp: () => moveTo(to, Math.max(index - 1, 0)),
      ArrowDown: () => moveTo(to, Math.min(index + 1, others(to))),
      ArrowLeft: () => sideways(-1),
      ArrowRight: () => sideways(1),
      " ": () => letGo("drop"),
      Enter: () => letGo("drop"),
      Escape: () => letGo("cancel"),
    }
    if (!keys[event.key]) return
    event.preventDefault()
    keys[event.key]()
  }

  return (
    <KanbanContext.Provider
      value={{
        value,
        drag,
        hintId,
        onCardPointerDown,
        onCardKeyDown,
        onCardBlur: () => {
          if (live.current?.by === "keyboard") letGo("cancel")
        },
      }}
    >
      <div
        ref={rootRef}
        data-slot="kanban"
        data-dragging={drag ? "" : undefined}
        className={cn(
          "-m-1 flex w-[calc(100%+0.5rem)] snap-x scroll-px-1 items-stretch gap-2 overflow-x-auto p-1 data-dragging:cursor-grabbing data-dragging:snap-none",
          className
        )}
        {...props}
      >
        {children}
      </div>
      <p id={hintId} hidden>
        Press Space to pick up the card, the arrow keys to move it, Space to
        drop it and Escape to put it back.
      </p>
      <p role="status" className="sr-only">
        {message}
      </p>
    </KanbanContext.Provider>
  )
}

function KanbanColumn({
  value,
  label,
  className,
  ...props
}: React.ComponentProps<"section"> & {
  /** The column id, as used in the board's `value`. */
  value: string
  /** Name read out by screen readers when a card moves here. */
  label: string
}) {
  return (
    <KanbanColumnContext.Provider value={value}>
      <section
        data-slot="kanban-column"
        data-value={value}
        aria-label={label}
        className={cn(
          "flex min-w-52 flex-1 snap-start flex-col rounded-xl bg-muted p-1 text-sm ring-1 ring-foreground/5",
          className
        )}
        {...props}
      />
    </KanbanColumnContext.Provider>
  )
}

function KanbanHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kanban-header"
      className={cn("flex h-9 items-center gap-2 pr-1 pl-2.5", className)}
      {...props}
    />
  )
}

function KanbanTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="kanban-title"
      className={cn(
        "flex min-w-0 items-center gap-2 truncate font-heading font-medium [&_svg]:size-4 [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

/** How many cards the column holds. Follows the card while it is being dragged. */
function KanbanCount({
  limit,
  className,
  ...props
}: React.ComponentProps<"span"> & {
  /** Most cards the column should hold. Over it, the count turns into a warning. */
  limit?: number
}) {
  const { value, drag } = useKanban()
  const column = React.useContext(KanbanColumnContext)
  const count =
    value[column].filter((id) => id !== drag?.id).length +
    (drag?.to === column ? 1 : 0)
  const over = limit !== undefined && count > limit

  return (
    <span
      data-slot="kanban-count"
      data-over={over || undefined}
      className={cn(
        "inline-flex items-center gap-1 text-xs text-muted-foreground tabular-nums data-over:font-medium data-over:text-warning [&_svg]:size-3.5",
        className
      )}
      {...props}
    >
      {over ? <TriangleAlertIcon aria-label="Over the limit" /> : null}
      {limit === undefined ? count : `${count} / ${limit}`}
    </span>
  )
}

function KanbanAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kanban-action"
      className={cn("ml-auto flex items-center gap-0.5", className)}
      {...props}
    />
  )
}

/** The cards of a column. Give it a `max-h-*` and `overflow-y-auto` and it scrolls while you drag. */
function KanbanList({
  empty = "No cards",
  className,
  children,
  ...props
}: React.ComponentProps<"ul"> & {
  /** Shown while the column has no cards. */
  empty?: React.ReactNode
}) {
  const { value, drag } = useKanban()
  const column = React.useContext(KanbanColumnContext)
  const here = drag?.to === column
  const isEmpty = !here && value[column].every((id) => id === drag?.id)

  return (
    <ul
      data-slot="kanban-list"
      className={cn(
        "relative flex min-h-16 flex-1 flex-col gap-1.5 p-px",
        className
      )}
      {...props}
    >
      {children}
      {here ? (
        <li
          aria-hidden
          data-slot="kanban-slot"
          style={{ height: drag.height, order: drag.index * 2 }}
          className="shrink-0 rounded-lg border border-dashed border-foreground/25 bg-foreground/3"
        />
      ) : null}
      {isEmpty ? (
        <li
          data-slot="kanban-empty"
          className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-foreground/15 p-4 text-xs text-muted-foreground"
        >
          {empty}
        </li>
      ) : null}
    </ul>
  )
}

function KanbanCard({
  value,
  label,
  disabled = false,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"li">, "value"> & {
  /** The card id, as used in the board's `value`. */
  value: string
  /** Name read out by screen readers while the card moves. */
  label: string
  /** Keeps the card in its place. */
  disabled?: boolean
}) {
  const board = useKanban()
  const column = React.useContext(KanbanColumnContext)
  const { drag } = board
  const dragging = drag?.id === value
  const place = drag
    ? board.value[column].filter((id) => id !== drag.id).indexOf(value)
    : -1

  return (
    <li
      data-slot="kanban-card"
      data-value={value}
      data-dragging={dragging ? "" : undefined}
      tabIndex={0}
      aria-label={label}
      aria-roledescription={disabled ? undefined : "Movable card"}
      aria-describedby={disabled ? undefined : board.hintId}
      style={{ order: drag && !dragging ? place * 2 + 1 : undefined, ...style }}
      className={cn(
        "flex shrink-0 flex-col gap-2 rounded-lg bg-card p-3 text-card-foreground shadow-raised ring-1 ring-foreground/10 transition-shadow outline-none select-none focus-visible:ring-2 focus-visible:ring-ring",
        !disabled &&
          "cursor-grab [-webkit-touch-callout:none] hover:ring-foreground/20 focus-visible:hover:ring-ring",
        "data-dragging:pointer-events-none data-dragging:absolute data-dragging:inset-x-0 data-dragging:opacity-0",
        "data-lifted:pointer-events-none data-lifted:z-50 data-lifted:cursor-grabbing data-lifted:text-sm data-lifted:shadow-floating data-lifted:ring-foreground/15 data-[lifted=keyboard]:ring-2 data-[lifted=keyboard]:ring-ring",
        className
      )}
      onPointerDown={(event) => {
        if (!disabled) board.onCardPointerDown(event, value, label)
      }}
      onKeyDown={(event) => {
        if (!disabled) board.onCardKeyDown(event, value, label)
      }}
      onBlur={board.onCardBlur}
      {...props}
    />
  )
}

function KanbanFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kanban-footer"
      className={cn("pt-1 *:data-[slot=button]:w-full *:data-[slot=button]:justify-start *:data-[slot=button]:text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Kanban,
  KanbanAction,
  KanbanCard,
  KanbanColumn,
  KanbanCount,
  KanbanFooter,
  KanbanHeader,
  KanbanList,
  KanbanTitle,
  type KanbanMove,
  type KanbanValue,
}
