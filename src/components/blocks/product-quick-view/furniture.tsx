import { cn } from "@/lib/utils"

import { colors, type ColorId, type Shape } from "./data"

const wood = "fill-[oklch(from_var(--chart-2)_0.72_0.075_h)]"
const woodDark = "fill-[oklch(from_var(--chart-2)_0.6_0.075_h)]"
const steel = "fill-none stroke-[oklch(from_var(--chart-1)_0.47_0.012_h)]"
const paint = "fill-(--paint) transition-[fill] duration-200 motion-reduce:transition-none"
const paintLine = "fill-none stroke-(--paint) transition-[stroke] duration-200 motion-reduce:transition-none"
/** One flat step darker, laid over the paint to turn a side away from the light. */
const shade = "fill-[oklch(from_var(--chart-1)_0.15_0.01_h_/_0.22)]"

const drawings: Record<Shape, React.ReactNode> = {
  lounge: (
    <>
      <path d="M86 236L112 148M214 236L194 160M86 236H214" className={cn(steel, "stroke-[7]")} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M72 62q-3-14 11-16l22-3q13-2 17 11l28 96q3 12-9 15l-24 6q-12 3-16-9z" className={paint} />
      <path d="M72 62q-3-14 11-16l5-.8q-6 5-4 15l27 98q3 10 12 11l-6 1.800q-12 3-16-9z" className={shade} />
      <path d="M112 146q-2-12 10-13l94-5q13-.5 15 12l2 14q2 13-11 15l-92 14q-12 1.5-14-10z" className={paint} />
      <path d="M114 158l118-15 1.5 11q2 13-11 15l-92 14q-12 1.5-14-10z" className={shade} />
      <path d="M182 118V168" className={cn(steel, "stroke-[7]")} strokeLinecap="round" />
      <path d="M94 116q-2-9 8-9h84q8 0 8 7v3q0 6-8 6h-84q-7 0-8-7z" className={wood} />
      <path d="M94 114q1 9 8 9h84q8 0 8-6v-2q-1 4-8 4h-84q-7 0-8-5z" className={woodDark} />
    </>
  ),
  stool: (
    <>
      <path d="M150 108V232" className={cn(paintLine, "stroke-[11]")} strokeLinecap="round" />
      <path d="M122 108L99 232M178 108L201 232" className={cn(paintLine, "stroke-[11]")} strokeLinecap="round" />
      <path d="M150 112V232" className="fill-none stroke-[oklch(from_var(--chart-1)_0.15_0.01_h_/_0.22)] stroke-[11]" strokeLinecap="round" />
      <path d="M110 178H190" className={cn(steel, "stroke-[5]")} />
      <rect x="92" y="88" width="116" height="22" rx="11" className={paint} />
      <path d="M92 99q0 11 11 11h94q11 0 11-11z" className={shade} />
    </>
  ),
  table: (
    <>
      <path d="M150 116V228" className={cn(steel, "stroke-[8]")} />
      <path d="M104 234q0-9 10-9h72q10 0 10 9z" className={paint} />
      <path d="M104 234q0-4 3-6h86q3 2 3 6z" className={shade} />
      <path d="M76 98h148v10q0 10-10 10H86q-10 0-10-10z" className={paint} />
      <path d="M76 107h148v1q0 10-10 10H86q-10 0-10-10z" className={shade} />
      <path d="M172 72h26v18q0 8-8 8h-10q-8 0-8-8z" className="fill-[oklch(from_var(--chart-2)_0.92_0.02_h)]" />
      <path d="M198 77h5q5 0 5 5v1q0 6-6 6h-4" className="fill-none stroke-[oklch(from_var(--chart-2)_0.92_0.02_h)] stroke-[3.5]" />
      <rect x="98" y="89" width="52" height="9" rx="1.5" className={wood} />
      <rect x="103" y="81" width="44" height="8" rx="1.5" className={woodDark} />
    </>
  ),
  shelf: (
    <>
      <path d="M70 62V222M230 62V222" className={cn(paintLine, "stroke-[7]")} strokeLinecap="round" />
      <path d="M70 62H230" className={cn(paintLine, "stroke-[7]")} strokeLinecap="round" />
      <g>
        <rect x="92" y="88" width="13" height="44" rx="1.5" className={paint} />
        <rect x="107" y="82" width="10" height="50" rx="1.5" className={woodDark} />
        <rect x="119" y="92" width="15" height="40" rx="1.5" className={cn(steel, "fill-[oklch(from_var(--chart-1)_0.47_0.012_h)] stroke-none")} />
        <rect x="137" y="90" width="11" height="43" rx="1.5" transform="rotate(12 142 132)" className="fill-[oklch(from_var(--chart-2)_0.92_0.02_h)]" />
        <path d="M184 132q-9-14-3-24h24q6 10-3 24z" className={paint} />
        <path d="M193 108c-3-14-13-18-19-19 0 10 7 17 19 19zM193 108c0-17 9-24 16-26 2 12-4 22-16 26z" className="fill-[oklch(from_var(--chart-3)_0.55_0.09_h)]" />
      </g>
      <rect x="62" y="132" width="176" height="10" rx="2" className={wood} />
      <rect x="96" y="176" width="52" height="8" rx="1.5" className={paint} />
      <rect x="101" y="168" width="44" height="8" rx="1.5" className="fill-[oklch(from_var(--chart-2)_0.92_0.02_h)]" />
      <circle cx="196" cy="166" r="18" className={cn(steel, "stroke-[5]")} />
      <rect x="62" y="184" width="176" height="10" rx="2" className={wood} />
      <path d="M62 139h176v1q0 2-2 2H64q-2 0-2-2zM62 191h176v1q0 2-2 2H64q-2 0-2-2z" className={woodDark} />
    </>
  ),
  bench: (
    <>
      <path d="M62 142L54 232M238 142L246 232" className={cn(paintLine, "stroke-[10]")} strokeLinecap="round" />
      <path d="M58 198H242" className={cn(paintLine, "stroke-[7]")} />
      <path d="M96 196q-2-15 7-22h12l3 9q3 6 13 7 8 1 8 6zM142 196q-2-15 7-22h12l3 9q3 6 13 7 8 1 8 6z" className={cn(steel, "fill-[oklch(from_var(--chart-1)_0.47_0.012_h)] stroke-none")} />
      <rect x="34" y="124" width="232" height="19" rx="4" className={wood} />
      <path d="M34 137h232v2q0 4-4 4H38q-4 0-4-4z" className={woodDark} />
      <path d="M168 112q0-7 8-7h52q8 0 8 7v5q0 7-8 7h-52q-8 0-8-7z" className={paint} />
      <path d="M168 116h68v1q0 7-8 7h-52q-8 0-8-7z" className={shade} />
    </>
  ),
  stand: (
    <>
      <path d="M150 34V226" className={cn(paintLine, "stroke-[10]")} strokeLinecap="round" />
      <path d="M150 58L118 40M150 58L182 40M150 78L112 62M150 78L188 62M150 100L124 86M150 100L176 86" className={cn(paintLine, "stroke-[6]")} strokeLinecap="round" />
      {[[118, 40], [182, 40], [112, 62], [188, 62], [124, 86], [176, 86], [150, 34]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" className={wood} />
      ))}
      <path d="M186 62q16 0 20 14l12 74q1 8-7 8h-42q-8 0-7-8l9-74q2-14 15-14z" className={cn(steel, "fill-[oklch(from_var(--chart-1)_0.42_0.01_h)] stroke-none")} />
      <path d="M190 76v82" className="stroke-[oklch(from_var(--chart-1)_0.28_0.01_h)] stroke-2" />
      <path d="M108 236q0-12 14-12h56q14 0 14 12z" className={paint} />
      <path d="M108 236q0-5 3-8h78q3 3 3 8z" className={shade} />
    </>
  ),
}

/** A product as a flat drawing. Its painted parts follow the chosen color. */
export function Furniture({ shape, color, className }: { shape: Shape; color: ColorId; className?: string }) {
  return (
    <svg
      viewBox="20 24 260 222"
      aria-hidden
      className={className}
      style={{ "--paint": colors[color].value } as React.CSSProperties}
    >
      {shape === "shelf" ? null : <path d="M44 238H256" className="stroke-foreground/20 stroke-[1.5]" />}
      {drawings[shape]}
    </svg>
  )
}
