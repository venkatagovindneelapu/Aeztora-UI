import { cn } from "@/lib/utils"

import type { Part } from "./data"

const WHEELS = [
  [58, 104],
  [202, 104],
]

/** Spokes from the hub to the rim, every 30 degrees. Rounded, so server and browser agree. */
const spokes = (x: number, y: number) =>
  Array.from({ length: 12 }, (_, i) => {
    const angle = (i * Math.PI) / 6
    const point = (radius: number) =>
      `${(x + Math.cos(angle) * radius).toFixed(1)} ${(y + Math.sin(angle) * radius).toFixed(1)}`
    return `M${point(5)}L${point(39)}`
  }).join("")

/** A bike in line work. The parts of the chosen job are drawn in full ink, the rest steps back. */
export function Bike({ parts, className }: { parts: Part[]; className?: string }) {
  const layer = (part: Part) =>
    cn(
      "transition-[color,opacity] duration-250 motion-reduce:transition-none",
      parts.includes(part) ? "text-brand" : cn("text-foreground", parts.length ? "opacity-40" : "opacity-75")
    )

  return (
    <svg
      viewBox="0 0 260 152"
      role="img"
      aria-label={parts.length ? `Bicycle with the ${parts.join(", ")} marked` : "Bicycle"}
      className={cn("fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round]", className)}
    >
      <g className={layer("wheels")}>
        {WHEELS.map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="44" strokeWidth="3" />
            <circle cx={x} cy={y} r="39" strokeWidth="1" />
            <path d={spokes(x, y)} strokeWidth="0.75" />
            <circle cx={x} cy={y} r="4.5" strokeWidth="1.75" />
          </g>
        ))}
      </g>
      <g className={layer("frame")} strokeWidth="3.25">
        <path d="M58 104 100 48H178L122 106H58M122 106 96 38M178 48l24 56M178 48l-5-13" />
        <path d="M86 36h22" strokeWidth="4.5" />
        <path d="M162 34h16c8 0 11 5 9 11" strokeWidth="2.75" />
      </g>
      <g className={layer("drive")}>
        <circle cx="122" cy="106" r="13" strokeWidth="2.25" />
        <circle cx="122" cy="106" r="4" strokeWidth="1.75" />
        <circle cx="58" cy="104" r="8.5" strokeWidth="2" />
        <path d="M58 95.5 122 93M58 112.5 122 119" strokeWidth="1.5" strokeDasharray="3 2" />
        <path d="m122 106 11 20M127 127h12" strokeWidth="2.75" />
      </g>
      <g className={layer("brakes")} strokeWidth="2.75">
        <path d="M193 58l8 3-2 8M75 68l-7-5 3-6" />
        <path d="M186 40c4 1 7 4 7 9" strokeWidth="1.75" />
        <path d="M168 36c-20 2-58 10-90 22" strokeWidth="1" />
      </g>
    </svg>
  )
}
