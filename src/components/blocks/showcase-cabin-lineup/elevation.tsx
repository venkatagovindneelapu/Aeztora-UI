import { cn } from "@/lib/utils"
import type { Cabin } from "./data"

/** Vertical boards, one every `step` centimetres, up to the line of the roof. */
function boards(width: number, top: (x: number) => number, step = 16) {
  return Array.from({ length: Math.floor(width / step) - 1 }, (_, i) => `M${(i + 1) * step} 0V${-top((i + 1) * step)}`).join("")
}

const shapes: Record<string, { wall: string; roof: string; top: (x: number) => number; glass: [x: number, y: number, w: number, h: number][]; bars: string }> = {
  nook: {
    wall: "M0 0V-250L240-216V0Z",
    roof: "M-14-250L254-212V-224L-14-264Z",
    top: (x) => 250 - (x / 240) * 34,
    glass: [[132, 176, 76, 84]],
    bars: "M170-176V-92",
  },
  halm: {
    wall: "M0 0V-214L160-330L320-214V0Z",
    roof: "M-18-206L160-335L338-206L332-196L160-321L-12-196Z",
    top: (x) => 214 + (116 * (160 - Math.abs(x - 160))) / 160,
    glass: [[176, 205, 104, 205]],
    bars: "M228-205V0M176-100H280",
  },
  loft: {
    wall: "M0 0V-196L200-440L400-196V0Z",
    roof: "M-20-184L200-452L420-184L410-176L200-432L-10-176Z",
    top: (x) => 196 + (244 * (200 - Math.abs(x - 200))) / 200,
    glass: [[138, 362, 124, 100], [214, 205, 132, 205]],
    bars: "M200-362V-262M280-205V0M138-312H262",
  },
  long: {
    wall: "M0 0V-290H580V0Z",
    roof: "M-28-290H608V-306H-28Z",
    top: () => 290,
    glass: [[190, 215, 330, 215]],
    bars: "M300-215V0M410-215V0",
  },
}

export const doorOf: Record<string, number> = { nook: 34, halm: 60, loft: 78, long: 64 }

/** One cabin seen from the front. The windows light up while it is chosen. */
export function Elevation({ cabin, on }: { cabin: Cabin; on: boolean }) {
  const shape = shapes[cabin.id]
  const door = doorOf[cabin.id]
  return (
    <g className={cn("transition-colors duration-300", on ? "text-foreground" : "text-muted-foreground/70")} stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
      <path d={shape.wall} vectorEffect="non-scaling-stroke" className={cn("transition-colors duration-300", on ? "fill-card" : "fill-background")} />
      <path d={boards(cabin.width, shape.top)} vectorEffect="non-scaling-stroke" strokeOpacity="0.25" />
      <path d={shape.roof} vectorEffect="non-scaling-stroke" className="fill-current" />
      <rect x={door} y={-cabin.door} width={84} height={cabin.door} vectorEffect="non-scaling-stroke" className="fill-background" />
      <circle cx={door + 72} cy={-98} r="3.5" className="fill-current" />
      {shape.glass.map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={-y} width={w} height={h} vectorEffect="non-scaling-stroke" className={cn("transition-colors duration-500", on ? "fill-chart-2" : "fill-muted")} />
      ))}
      <path d={shape.bars} fill="none" vectorEffect="non-scaling-stroke" />
    </g>
  )
}

/** A measuring line with a tick at both ends and its number. */
export function Measure({ from, to, label, side = 0 }: { from: [number, number]; to: [number, number]; label: string; side?: number }) {
  const upright = from[0] === to[0]
  const tick = upright ? "h16m-8 0" : "v16m0-8"
  const start = upright ? `M${from[0] - 8} ${from[1]}` : `M${from[0]} ${from[1] - 8}`
  const end = upright ? `M${to[0] - 8} ${to[1]}` : `M${to[0]} ${to[1] - 8}`
  // An upright line carries its number on top, where no roof is in the way.
  const x = (from[0] + to[0]) / 2
  const y = upright ? to[1] - 16 : from[1] + side
  return (
    <g className="text-brand">
      <path d={`${start}${tick}${end}${tick}M${from.join(" ")}L${to.join(" ")}`} fill="none" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
      <text x={x} y={y} textAnchor="middle" className="fill-current text-[22px] font-medium tabular-nums">
        {label}
      </text>
    </g>
  )
}

/** A person, 175 centimetres tall with the feet at zero. */
export function Person() {
  return (
    <g className="fill-foreground">
      <circle cy="-162" r="12.5" />
      <path d="M-20-138q1-8 10-9h20q9 1 10 9l5 54q0 5-4 5t-5-5l-5-40-1 40 4 80q0 4-6 4t-6-4l-2-72-2 72q0 4-6 4t-6-4l4-80-1-40-5 40q-1 5-5 5t-4-5z" />
    </g>
  )
}
