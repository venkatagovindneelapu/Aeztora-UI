"use client"

import * as React from "react"
import { useInView, type Transition } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { ChartFrame } from "@/components/ui/chart"

type PlotPoint = { x: number; y: number }
type PlotMargin = Record<"top" | "right" | "bottom" | "left", number>

type PlotState = {
  /** Size of the drawing in pixels, inside the margins. */
  width: number
  height: number
  margin: PlotMargin
  /** The place that is pointed at or reached with the keyboard. */
  active: number | null
  /** Turns true once, when the plot scrolls into view. Marks grow from nothing at that moment. */
  shown: boolean
  /** Timing for a mark. `order` delays it during the entrance, and does nothing after that. */
  ease: (order?: number) => Transition
}

const PlotContext = React.createContext<PlotState | null>(null)

/** The state of the plot around this part. */
function usePlot() {
  const state = React.useContext(PlotContext)
  if (!state) throw new Error("usePlot must be used within a <Plot />")
  return state
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max))

/** Maps numbers to pixels: `plotScale([0, 100], [height, 0])`. */
function plotScale([from, to]: [number, number], [start, end]: [number, number]) {
  return (value: number) => start + ((value - from) / (to - from || 1)) * (end - start)
}

/** Width of a small label in pixels, by rule of thumb. */
const plotTextWidth = (text: string, size = 12) => text.length * size * 0.56

/** Cuts a name to the room there is. */
function plotFit(text: string, room: number, size = 12) {
  if (plotTextWidth(text, size) <= room) return text
  const count = Math.floor(room / (size * 0.56)) - 1
  return count < 2 ? "" : `${text.slice(0, count).trimEnd()}…`
}

/** A line through points. "smooth" never overshoots a point, so it shows no highs that are not there. */
function plotLine(points: PlotPoint[], curve: "smooth" | "straight" | "step" = "smooth") {
  if (points.length === 0) return ""
  const [first, ...rest] = points
  const start = `M${first.x},${first.y}`
  if (curve === "straight") return start + rest.map(({ x, y }) => `L${x},${y}`).join("")
  if (curve === "step") return start + rest.map(({ x, y }) => `H${x}V${y}`).join("")

  const slopes = rest.map((point, i) => (point.y - points[i].y) / (point.x - points[i].x || 1))
  const tangents = points.map((_, i) => {
    const [before = slopes[i] ?? 0, after = before] = [slopes[i - 1], slopes[i]]
    return before * after <= 0 ? 0 : (2 * before * after) / (before + after)
  })
  const curves = rest.map(({ x, y }, i) => {
    const from = points[i]
    const third = (x - from.x) / 3
    return `C${from.x + third},${from.y + tangents[i] * third},${x - third},${y - tangents[i + 1] * third},${x},${y}`
  })
  return start + curves.join("")
}

/** The surface between two lines. */
function plotArea(top: PlotPoint[], bottom: PlotPoint[], curve?: "smooth" | "straight") {
  return top.length ? `${plotLine(top, curve)}${plotLine([...bottom].reverse(), curve).replace("M", "L")}Z` : ""
}

/** The closest stop in the direction of an arrow key. */
function neighbour(stops: PlotPoint[], from: number, key: string) {
  const isAcross = key === "ArrowLeft" || key === "ArrowRight"
  const way = key === "ArrowRight" || key === "ArrowDown" ? 1 : -1
  const [best] = stops
    .map((stop, index) => {
      const across = stop.x - stops[from].x
      const down = stop.y - stops[from].y
      const ahead = way * (isAcross ? across : down)
      return { index, ahead, score: ahead + Math.abs(isAcross ? down : across) * 2 }
    })
    .filter(({ ahead }) => ahead > 0.5)
    .sort((a, b) => a.score - b.score)
  return best?.index ?? from
}

/** Floats next to a point, stays inside the plot, and glides from one point to the next. */
function PlotTooltip({ x, y, side, children }: PlotPoint & { side: "top" | "side"; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useLayoutEffect(() => {
    const node = ref.current
    const parent = node?.parentElement
    if (!node || !parent) return
    const { offsetWidth: width, offsetHeight: height } = node
    const isTop = side === "top"
    let left = isTop ? x - width / 2 : x + 14
    let top = isTop ? y - height - 12 : y - height / 2
    if (!isTop && left + width > parent.clientWidth) left = x - 14 - width
    // Above the mark it may stick out of the plot, so it does not cover what it is about.
    const highest = isTop ? -64 : -12
    if (isTop && top < highest) top = y + 16
    left = clamp(left, 0, Math.max(parent.clientWidth - width, 0))
    top = clamp(top, highest, Math.max(parent.clientHeight - height, highest))
    // The first position is not animated: reading the layout once makes it stick.
    if (!node.style.translate) node.style.transition = "none"
    node.style.translate = `${Math.round(left)}px ${Math.round(top)}px`
    void node.offsetWidth
    node.style.transition = ""
  })

  return (
    <div
      ref={ref}
      role="status"
      data-slot="plot-tooltip"
      className="pointer-events-none absolute top-0 left-0 z-10 w-max max-w-64 min-w-28 rounded-lg bg-popover px-2.5 py-2 text-xs text-popover-foreground shadow-floating ring-1 ring-foreground/10 transition-[translate] duration-150 ease-out animate-in fade-in-0 motion-reduce:transition-none motion-reduce:animate-none"
    >
      {children}
    </div>
  )
}

type PlotOptions = {
  /** Height in pixels, with the axes. */
  height?: number
  /** Room around the drawing for axes and labels. A function gets the full width, to do something else on a phone. */
  margin?: Partial<PlotMargin> | ((width: number) => Partial<PlotMargin>)
  /** Every place that can be read, in pixels inside the margins. The tooltip points at it. */
  stops: (area: { width: number; height: number }) => PlotPoint[]
  /** How the pointer picks a stop: the closest one across, down, in any direction, or the mark with that `data-index`. */
  snap?: "x" | "y" | "nearest" | "mark"
  /** With "nearest": how many pixels away a stop may be. */
  reach?: number
  /** What the tooltip says about a stop. Build it with `PlotTip`. */
  tooltip?: (index: number) => React.ReactNode
  tooltipSide?: "top" | "side"
  /** The chosen stop. Use with `onActiveChange` to link plots together. */
  active?: number | null
  onActiveChange?: (index: number | null) => void
  /** Called when a stop is clicked, or chosen with Enter. */
  onStopSelect?: (index: number) => void
  /** Read out after the label when the plot gets focus. */
  hint?: string
  children: React.ReactNode | ((state: PlotState) => React.ReactNode)
}

function PlotBox({
  label, height = 240, margin, stops, snap = "x", reach = 40, tooltip, tooltipSide = snap === "x" ? "side" : "top",
  active: activeProp, onActiveChange, onStopSelect, hint = "Use the arrow keys to read each value.",
  children, className, style, ...props
}: PlotOptions & Omit<React.ComponentProps<"div">, keyof PlotOptions> & { label: string }) {
  const box = React.useRef<HTMLDivElement>(null)
  const [outer, setOuter] = React.useState(0)
  const [inner, setInner] = React.useState<number | null>(null)
  const [settled, setSettled] = React.useState(false)
  const still = useReducedMotion()
  const inView = useInView(box, { once: true, amount: 0.25 })
  const shown = outer > 0 && (still || inView)

  React.useEffect(() => {
    // A hidden plot measures zero. It keeps its size, so nothing starts again when it comes back.
    const observer = new ResizeObserver(([entry]) => setOuter((width) => entry.contentRect.width || width))
    if (box.current) observer.observe(box.current)
    return () => observer.disconnect()
  }, [])

  // Once everything has arrived, new numbers move without waiting for their turn.
  React.useEffect(() => {
    if (!shown) return
    const timer = setTimeout(() => setSettled(true), 1300)
    return () => clearTimeout(timer)
  }, [shown])

  const space = { top: 8, right: 8, bottom: 24, left: 40, ...(typeof margin === "function" ? margin(outer) : margin) }
  const [width, tall] = [outer - space.left - space.right, height - space.top - space.bottom]
  const area = { width: Math.max(width, 0), height: Math.max(tall, 0) }
  const points = area.width > 0 ? stops(area) : []
  const wanted = activeProp === undefined ? inner : activeProp
  const active = wanted !== null && points[wanted] ? wanted : null
  const stop = active === null ? undefined : points[active]

  function setActive(next: number | null) {
    if (next === active) return
    setInner(next)
    onActiveChange?.(next)
  }

  function find(event: React.PointerEvent | React.MouseEvent) {
    if (snap === "mark") {
      const mark = (event.target as Element).closest<SVGElement>("[data-index]")
      return mark ? Number(mark.dataset.index) : null
    }
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left - space.left
    const y = event.clientY - rect.top - space.top
    const away = points.map((point) => Math.hypot(snap === "y" ? 0 : point.x - x, snap === "x" ? 0 : point.y - y))
    const least = Math.min(...away)
    return points.length && least < (snap === "nearest" ? reach : Infinity) ? away.indexOf(least) : null
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") return setActive(null)
    const isArrow = event.key.startsWith("Arrow")
    if (!isArrow && !["Home", "End", "Enter", " "].includes(event.key)) return
    event.preventDefault()
    if (event.key === "Enter" || event.key === " ") return active === null ? undefined : onStopSelect?.(active)
    const last = points.length - 1
    if (!isArrow || active === null) return setActive(event.key === "End" ? last : 0)
    if (snap === "nearest" || snap === "mark") return setActive(neighbour(points, active, event.key))
    const isBack = event.key === "ArrowLeft" || event.key === "ArrowUp"
    setActive(clamp(active + (isBack ? -1 : 1), 0, last))
  }

  const state: PlotState = {
    ...area,
    margin: space,
    active,
    shown,
    ease: (order = 0) => ({
      duration: still ? 0 : 0.55,
      delay: still || settled ? 0 : Math.min(order * 0.035, 0.7),
      ease: [0.22, 1, 0.36, 1],
    }),
  }

  return (
    <div
      ref={box}
      role="application"
      tabIndex={0}
      aria-label={`${label}. ${hint}`}
      className={cn(
        "relative w-full touch-pan-y rounded-xs text-xs outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50",
        onStopSelect && active !== null && "cursor-pointer",
        className
      )}
      style={{ height, ...style }}
      onPointerMove={(event) => setActive(find(event))}
      onPointerDown={(event) => setActive(find(event))}
      // A finger that lifts leaves the tooltip where it is. The next tap elsewhere closes it.
      onPointerLeave={(event) => event.pointerType === "mouse" && setActive(null)}
      onClick={(event) => {
        const index = find(event)
        if (index !== null) onStopSelect?.(index)
      }}
      onKeyDown={onKeyDown}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible") && active === null) setActive(0)
      }}
      onBlur={() => setActive(null)}
      {...props}
    >
      {area.width > 0 ? (
        <svg aria-hidden="true" width={outer} height={height} className="absolute inset-0 overflow-visible">
          <g transform={`translate(${space.left} ${space.top})`}>
            <PlotContext.Provider value={state}>
              {typeof children === "function" ? children(state) : children}
            </PlotContext.Provider>
          </g>
        </svg>
      ) : null}
      {stop && active !== null && tooltip ? (
        <PlotTooltip x={stop.x + space.left} y={stop.y + space.top} side={tooltipSide}>
          {tooltip(active)}
        </PlotTooltip>
      ) : null}
    </div>
  )
}

/**
 * The base for charts you draw yourself in SVG. It measures the room, finds the nearest point for the pointer
 * and the arrow keys, places the tooltip, runs the entrance once and keeps a table of the numbers for screen readers.
 * Takes the props of `ChartFrame` too: `label`, `columns`, `rows`, `legend`, `view`, `loading` and `emptyMessage`.
 */
function Plot({
  columns, rows, view, loading, emptyMessage, legend, legendPosition, className, ...props
}: PlotOptions & Omit<React.ComponentProps<typeof ChartFrame>, keyof PlotOptions | "ref">) {
  const frame = { columns, rows, view, loading, emptyMessage, legend, legendPosition, className }
  return (
    <ChartFrame data-slot="plot" label={props.label} height={props.height ?? 240} {...frame}>
      <PlotBox {...props} />
    </ChartFrame>
  )
}

const AXIS_TEXT = "fill-muted-foreground tabular-nums"

/** Numbers up the side, with a hairline for each. */
function PlotYAxis({ ticks, scale, format = String, grid = true }: {
  ticks: number[]
  scale: (value: number) => number
  format?: (value: number) => string
  grid?: boolean
}) {
  const { width } = usePlot()
  return (
    <g data-slot="plot-y-axis">
      {ticks.map((tick) => (
        <g key={tick} transform={`translate(0 ${scale(tick)})`}>
          {grid ? <line x2={width} className={tick === 0 ? "stroke-foreground/25" : "stroke-border"} /> : null}
          <text {...{ x: -8, dy: "0.35em", textAnchor: "end" }} className={AXIS_TEXT}>{format(tick)}</text>
        </g>
      ))}
    </g>
  )
}

/** Names or numbers along the bottom. Leaves some out when they would touch. */
function PlotXAxis({ ticks, grid = false, side = "bottom" }: {
  ticks: { x: number; label: string }[]
  /** Draw a hairline up from each one. */
  grid?: boolean
  side?: "top" | "bottom"
}) {
  const { width, height, margin } = usePlot()
  const half = (label: string) => plotTextWidth(label) / 2
  const places = ticks.map(({ x, label }) => clamp(x, half(label) - margin.left, width + margin.right - half(label)))
  const fits = (every: number) =>
    ticks.every((tick, i) => {
      if (i < every || i % every) return true
      return places[i] - places[i - every] > half(tick.label) + half(ticks[i - every].label) + 6
    })
  const step = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30].find(fits) ?? 60
  const at = { y: side === "top" ? -10 : height + 18, textAnchor: "middle" as const, className: AXIS_TEXT }
  return (
    <g data-slot="plot-x-axis">
      {ticks.map(({ x, label }, i) =>
        i % step ? null : (
          <g key={`${label}-${i}`}>
            {grid ? <line x1={x} x2={x} y2={height} className="stroke-border" /> : null}
            <text {...at} x={places[i]}>{label}</text>
          </g>
        )
      )}
    </g>
  )
}

/** Hairlines through the active point. Give it `x`, `y` or both. */
function PlotCrosshair({ x, y }: { x?: number; y?: number }) {
  const { width, height } = usePlot()
  const line = "stroke-foreground/25 transition-transform duration-100 ease-out motion-reduce:transition-none"
  return (
    <g data-slot="plot-crosshair" className="pointer-events-none">
      {x === undefined ? null : <line y2={height} className={line} style={{ transform: `translateX(${x}px)` }} />}
      {y === undefined ? null : <line x2={width} className={line} style={{ transform: `translateY(${y}px)` }} />}
    </g>
  )
}

/** Uncovers lines and areas from left to right, once. */
function PlotReveal({ children, duration = 1 }: { children: React.ReactNode; duration?: number }) {
  const { shown } = usePlot()
  return (
    <g
      data-slot="plot-reveal"
      className="transition-[clip-path] ease-in-out motion-reduce:transition-none"
      style={{ clipPath: `inset(-40px ${shown ? "-40px" : "100%"} -40px -40px)`, transitionDuration: `${duration}s` }}
    >
      {children}
    </g>
  )
}

/** A marker with a ring in the colour of the surface, so it stays readable on top of a line. */
function PlotDot({ color = "var(--chart-1)", className, ...props }: React.ComponentProps<"circle">) {
  return (
    <circle data-slot="plot-dot" r={5} fill={color} strokeWidth={2} className={cn("stroke-card", className)} {...props} />
  )
}

type PlotTipRow = {
  label: React.ReactNode
  value?: React.ReactNode
  /** Draws a key in this colour before the label. */
  color?: string
  /** Shape of the key. Match the mark in the drawing. */
  mark?: "line" | "square" | "dot"
}

const KEYS = { line: "h-0.5 w-3", square: "size-2 rounded-xs", dot: "size-2 rounded-full" }

/** The text of a tooltip: a title, and a row for each number. */
function PlotTip({ title, rows = [], note }: { title: React.ReactNode; rows?: PlotTipRow[]; note?: React.ReactNode }) {
  return (
    <div data-slot="plot-tip" className="grid gap-1.5">
      <div className="font-medium">{title}</div>
      {rows.length ? (
        <div className="grid gap-1">
          {rows.map((row, i) => (
            <div key={i} className="flex items-center gap-1.5">
              {row.color ? (
                <span aria-hidden="true" className={cn("shrink-0", KEYS[row.mark ?? "line"])} style={{ background: row.color }} />
              ) : null}
              <span className="text-muted-foreground">{row.label}</span>{" "}
              <span className="ml-auto pl-3 font-medium tabular-nums">{row.value}</span>
            </div>
          ))}
        </div>
      ) : null}
      {note ? <div className="border-t pt-1.5 text-pretty text-muted-foreground">{note}</div> : null}
    </div>
  )
}

export { Plot, PlotCrosshair, PlotDot, PlotReveal, PlotTip, PlotXAxis, PlotYAxis, usePlot }
export { plotArea, plotFit, plotLine, plotScale, plotTextWidth }
export type { PlotPoint, PlotState, PlotTipRow }
