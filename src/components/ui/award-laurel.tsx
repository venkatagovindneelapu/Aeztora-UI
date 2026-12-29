"use client"

import * as React from "react"
import { useInView } from "motion/react"
import { cn } from "@/lib/utils"

const round = (value: number) => Math.round(value * 100) / 100

/** The stem is a piece of a circle that opens at the top. Leaves sit on it in pairs and get smaller towards the tip. */
function branch(leaves: number) {
  return Array.from({ length: leaves }, (_, at) => {
    const share = leaves === 1 ? 1 : at / (leaves - 1)
    // 180 is the bottom of the circle, 0 the top. The stem climbs along its left side.
    const angle = 165 - share * 131
    const rad = (angle * Math.PI) / 180
    const x = 60 - 48 * Math.sin(rad)
    const y = 60 - 48 * Math.cos(rad)
    // The way the stem is going at this point, so every leaf leans towards the tip.
    const turn = (Math.atan2(-Math.sin(rad), Math.cos(rad)) * 180) / Math.PI
    return { x: round(x), y: round(y), turn: round(turn), size: round(1 - share * 0.35), at }
  })
}

const leaf = "M0 0C3 -6 11 -8 19 -5C15 2 7 4 0 0Z"

function Branch({ leaves, grown, mirrored = false }: { leaves: number; grown: boolean; mirrored?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 62 120"
      data-grown={grown ? "" : undefined}
      className={cn("group/branch h-(--laurel-height) w-auto shrink-0 overflow-visible", mirrored && "-scale-x-100")}
    >
      <path d="M56 107.8A48 48 0 0 1 33.2 20.2" pathLength={1} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="1" className="[stroke-dashoffset:1] transition-[stroke-dashoffset] duration-900 ease-out group-data-grown/branch:[stroke-dashoffset:0] motion-reduce:transition-none" />
      {branch(leaves).map(({ x, y, turn, size, at }) => (
        <g key={at} transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
          {[0, 1].map((side) => (
            <g key={side} transform={side ? "rotate(-34)" : "rotate(34) scale(1 -1)"}>
              <path
                d={leaf}
                fill="currentColor"
                className="scale-0 transition-[scale] duration-500 ease-[cubic-bezier(.3,1.5,.5,1)] [transform-box:view-box] [transform-origin:0_0] group-data-grown/branch:scale-100 motion-reduce:transition-none"
                style={{ transitionDelay: `${at * 70 + side * 35}ms` }}
              />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}

/** Two laurel branches around a few words. They grow once, from the bottom to the tip. */
function AwardLaurel({
  size = "default",
  leaves = 8,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  size?: "sm" | "default" | "lg"
  /** Pairs of leaves on each branch. */
  leaves?: number
}) {
  const root = React.useRef<HTMLDivElement>(null)
  const seen = useInView(root, { once: true, amount: 0.5 })
  return (
    <div
      ref={root}
      data-slot="award-laurel"
      data-size={size}
      className={cn(
        "group/laurel inline-flex max-w-full items-center justify-center text-foreground [--laurel-height:--spacing(28)] data-[size=lg]:[--laurel-height:--spacing(44)] data-[size=sm]:[--laurel-height:--spacing(20)]",
        className
      )}
      {...props}
    >
      <Branch leaves={leaves} grown={seen} />
      <div className="min-w-0 px-1 text-center">{children}</div>
      <Branch leaves={leaves} grown={seen} mirrored />
    </div>
  )
}

/** A small line above the title, such as the year. */
function AwardLaurelLabel({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="award-laurel-label" className={cn("text-xs text-balance text-muted-foreground group-data-[size=lg]/laurel:text-sm", className)} {...props} />
}

/** The award, the rank or the score. */
function AwardLaurelTitle({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="award-laurel-title"
      className={cn("my-0.5 font-heading text-xl/6 font-semibold tracking-tight text-balance group-data-[size=lg]/laurel:my-1 group-data-[size=lg]/laurel:text-4xl group-data-[size=sm]/laurel:text-base/5", className)}
      {...props}
    />
  )
}

export { AwardLaurel, AwardLaurelLabel, AwardLaurelTitle }
