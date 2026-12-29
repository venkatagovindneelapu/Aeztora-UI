import * as React from "react"
import { cn } from "@/lib/utils"

/* Each mark is drawn in a box of 24 by 24. Only transform and opacity move, so they stay smooth on a busy page. */
const motion = `
@keyframes mini-loader-rise { 0%, 60%, 100% { transform: translateY(0) } 30% { transform: translateY(-6px) } }
@keyframes mini-loader-turn { to { transform: rotate(360deg) } }
@keyframes mini-loader-fold { 0%, 10% { transform: perspective(60px) rotateX(-180deg); opacity: 0 } 25%, 75% { transform: perspective(60px) rotateX(0); opacity: 1 } 90%, 100% { transform: perspective(60px) rotateY(180deg); opacity: 0 } }
@keyframes mini-loader-bar { 0%, 100% { transform: scaleY(0.35) } 50% { transform: scaleY(1) } }
@keyframes mini-loader-lit { 0% { opacity: 1 } 70%, 100% { opacity: 0.16 } }
@keyframes mini-loader-wave { 0%, 70%, 100% { transform: scale(1) } 35% { transform: scale(0.2) } }
@keyframes mini-loader-tumble { 0% { transform: translateX(0) rotate(0) } 25% { transform: translateX(0) rotate(90deg) } 50% { transform: translateX(10px) rotate(90deg) } 75% { transform: translateX(10px) rotate(180deg) } 100% { transform: translateX(0) rotate(180deg) } }
@keyframes mini-loader-stack { 0% { transform: translateY(-7px); opacity: 0 } 20%, 60% { transform: translateY(0); opacity: 1 } 85%, 100% { transform: translateY(0); opacity: 0 } }
@keyframes mini-loader-calm { 0%, 100% { opacity: 1 } 50% { opacity: 0.35 } }
@media (prefers-reduced-motion: reduce) { [data-slot=mini-loader] * { animation: none !important } [data-slot=mini-loader] { animation: mini-loader-calm 2.4s ease-in-out infinite } }`

const run = (name: string, seconds: number, delay = 0, ease = "ease-in-out"): React.CSSProperties => ({
  animation: `mini-loader-${name} ${seconds}s ${ease} ${delay}s infinite`,
  transformBox: "fill-box",
  transformOrigin: "center",
})

/** The eight outer cells of a grid of nine, in the order a snake would take. */
const ROUND = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [0, 1]]

const marks = {
  dots: [4, 12, 20].map((cx, i) => <circle key={cx} cx={cx} cy={14} r={2.6} style={run("rise", 1.1, i * 0.13 - 1.1)} />),
  orbit: (
    <>
      <circle cx={12} cy={12} r={9} fill="none" stroke="currentColor" strokeWidth={1.5} opacity={0.2} />
      <circle cx={12} cy={12} r={2} />
      <g style={{ ...run("turn", 1.5, 0, "linear"), transformBox: "view-box" }}>
        <circle cx={12} cy={3} r={2.6} />
      </g>
      <g style={{ ...run("turn", 2.7, -1, "linear"), transformBox: "view-box" }}>
        <circle cx={12} cy={21} r={1.7} opacity={0.55} />
      </g>
    </>
  ),
  fold: [[3, 3], [12.5, 3], [12.5, 12.5], [3, 12.5]].map(([x, y], i) => (
    <rect key={i} x={x} y={y} width={8.5} height={8.5} style={{ ...run("fold", 2.2, i * 0.22 - 2.2), transformOrigin: i < 2 ? "bottom" : "top" }} />
  )),
  bars: [3, 8, 13, 18].map((x, i) => <rect key={x} x={x} y={3} width={3} height={18} style={run("bar", 0.95, [-0.6, -0.25, -0.8, -0.4][i])} />),
  snake: (
    <>
      {ROUND.map(([x, y], i) => (
        <rect key={i} x={3 + x * 6.5} y={3 + y * 6.5} width={5} height={5} style={run("lit", 1.04, i * 0.13 - 1.04, "linear")} />
      ))}
      <rect x={9.5} y={9.5} width={5} height={5} opacity={0.16} />
    </>
  ),
  wave: Array.from({ length: 9 }, (_, i) => (
    <rect key={i} x={3 + (i % 3) * 6.5} y={3 + Math.floor(i / 3) * 6.5} width={5} height={5} style={run("wave", 1.3, ((i % 3) + (2 - Math.floor(i / 3))) * 0.11 - 1.3)} />
  )),
  tumble: (
    <>
      <rect x={2} y={19} width={20} height={1.5} opacity={0.3} />
      <rect x={3} y={9.5} width={8} height={8} style={run("tumble", 1.8, 0, "cubic-bezier(.6,0,.3,1)")} />
    </>
  ),
  stack: [17, 10.5, 4].map((y, i) => <rect key={y} x={3} y={y} width={18} height={4} style={run("stack", 1.7, i * 0.2 - 1.7, "ease-out")} />),
}

type MiniLoaderVariant = keyof typeof marks

/** A small looping mark in the colour of the text around it. For waits of a second or two. */
function MiniLoader({
  variant = "dots",
  label = "Loading",
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "children"> & {
  /** Which mark. Use one for the same kind of wait everywhere. */
  variant?: MiniLoaderVariant
  /** What screen readers hear. Give an empty text when words stand next to it. */
  label?: string
}) {
  return (
    <>
      <style href="mini-loader" precedence="default">
        {motion}
      </style>
      <svg
        data-slot="mini-loader"
        data-variant={variant}
        viewBox="0 0 24 24"
        fill="currentColor"
        role={label ? "status" : undefined}
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
        className={cn("size-4 shrink-0 overflow-visible", className)}
        {...props}
      >
        {marks[variant]}
      </svg>
    </>
  )
}

const miniLoaderVariants = Object.keys(marks) as MiniLoaderVariant[]

export { MiniLoader, miniLoaderVariants, type MiniLoaderVariant }
