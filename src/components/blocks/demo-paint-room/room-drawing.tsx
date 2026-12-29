import { cn } from "@/lib/utils"

import { write, type Room } from "./data"

const SCALE = 48
const COS = Math.cos(Math.PI / 6)
const FLOOR = { x: 300, y: 200 }

/** From metres in the room to a place in the drawing. The far corner stands still. */
const at = (x: number, y: number, z: number) =>
  `${Math.round((FLOOR.x + (x - y) * COS * SCALE) * 10) / 10} ${Math.round((FLOOR.y + (x + y) * 0.5 * SCALE - z * SCALE) * 10) / 10}`

const shape = (...points: string[]) => `M${points.join("L")}Z`

type Hole = { from: number; wide: number; low: number; high: number; door: boolean }

/** Puts doors and windows side by side with the same space between them. */
function holes(length: number, doors: number, windows: number): Hole[] {
  const items = [...Array(doors).fill(true), ...Array(windows).fill(false)] as boolean[]
  const used = items.reduce((sum, door) => sum + (door ? 0.85 : 1.15), 0)
  const gap = Math.max(0.08, (length - used) / (items.length + 1))
  let from = gap
  return items.map((door) => {
    const wide = door ? 0.85 : 1.15
    const hole = { from, wide, low: door ? 0 : 0.9, high: door ? 2 : 1.95, door }
    from += wide + gap
    return hole
  })
}

/** The two far walls and the floor. Doors go on the left wall first, windows on the right one. */
export function RoomDrawing({ room, wall }: { room: Room; wall: string }) {
  const { width, depth, height } = room
  const left = holes(depth, room.doors, Math.floor(room.windows / 2))
  const right = holes(width, 0, Math.ceil(room.windows / 2))

  return (
    <svg
      viewBox="0 0 600 500"
      role="img"
      aria-label={`A room of ${write(width)} by ${write(depth)} metres, ${write(height)} metres high, with ${room.doors} doors and ${room.windows} windows`}
      className="block h-auto w-full"
    >
      <path d={shape(at(0, 0, 0), at(width, 0, 0), at(width, depth, 0), at(0, depth, 0))} className="fill-muted stroke-foreground/30" />
      <g className="stroke-foreground/12">
        {Array.from({ length: Math.ceil(depth) - 1 }, (_, line) => (
          <path key={line} d={`M${at(0, line + 1, 0)}L${at(width, line + 1, 0)}`} />
        ))}
      </g>
      <path d={shape(at(0, 0, 0), at(0, depth, 0), at(0, depth, height), at(0, 0, height))} className={cn("transition-[fill] duration-250", wall)} />
      <path d={shape(at(0, 0, 0), at(width, 0, 0), at(width, 0, height), at(0, 0, height))} className={cn("transition-[fill] duration-250", wall)} />
      <path d={shape(at(0, 0, 0), at(width, 0, 0), at(width, 0, height), at(0, 0, height))} className="fill-foreground/15" />
      {left.map((hole, index) => (
        <g key={`left-${index}`}>
          <path
            d={shape(at(0, hole.from, hole.low), at(0, hole.from + hole.wide, hole.low), at(0, hole.from + hole.wide, hole.high), at(0, hole.from, hole.high))}
            className="fill-card stroke-foreground/50"
          />
          {hole.door ? null : (
            <path
              d={`M${at(0, hole.from + hole.wide / 2, hole.low)}L${at(0, hole.from + hole.wide / 2, hole.high)}`}
              className="stroke-foreground/50"
            />
          )}
        </g>
      ))}
      {right.map((hole, index) => (
        <g key={`right-${index}`}>
          <path
            d={shape(at(hole.from, 0, hole.low), at(hole.from + hole.wide, 0, hole.low), at(hole.from + hole.wide, 0, hole.high), at(hole.from, 0, hole.high))}
            className="fill-card stroke-foreground/50"
          />
          <path d={`M${at(hole.from + hole.wide / 2, 0, hole.low)}L${at(hole.from + hole.wide / 2, 0, hole.high)}`} className="stroke-foreground/50" />
        </g>
      ))}
      {/* Sizes along the edges */}
      <g className="fill-none stroke-brand">
        <path d={`M${at(0, depth + 0.35, 0)}L${at(width, depth + 0.35, 0)}`} />
        <path d={`M${at(width + 0.35, 0, 0)}L${at(width + 0.35, depth, 0)}`} />
        <path d={`M${at(width + 0.35, 0, 0)}L${at(width + 0.35, 0, height)}`} />
      </g>
      <g className="fill-foreground stroke-background stroke-[7] text-[20px] font-medium tabular-nums [paint-order:stroke]" textAnchor="middle" dominantBaseline="middle">
        <text transform={`translate(${at(width / 2, depth + 0.35, 0)})`}>{write(width)} m</text>
        <text transform={`translate(${at(width + 0.35, depth / 2, 0)})`}>{write(depth)} m</text>
        <text textAnchor="start" dx="9" transform={`translate(${at(width + 0.35, 0, height / 2)})`}>{write(height)} m</text>
      </g>
    </svg>
  )
}
