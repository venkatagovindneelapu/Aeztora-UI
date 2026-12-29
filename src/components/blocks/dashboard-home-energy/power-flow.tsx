"use client"

import * as React from "react"
import { BatteryMediumIcon, HouseIcon, SunIcon, UtilityPoleIcon, type LucideIcon } from "lucide-react"
import { useInView } from "motion/react"

import { NumberTicker } from "@/components/ui/number-ticker"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { BATTERY, type Hour } from "./data"

/** A pipe between two places. Beads run along it, more and faster when more power flows. */
function Pipe({ d, power, back = false, ink, moving }: { d: string; power: number; back?: boolean; ink: string; moving: boolean }) {
  const on = power > 0.05
  const beads = on ? Math.min(6, Math.ceil(power * 1.4) + 1) : 0
  const time = Math.max(1.4, 4.2 - power * 0.6)
  return (
    <g>
      <path d={d} fill="none" strokeWidth={10} strokeLinejoin="round" className="stroke-muted" />
      <path d={d} fill="none" strokeWidth={on ? 2 + power * 1.3 : 0} strokeLinejoin="round" stroke={ink} className="opacity-45 transition-[stroke-width] duration-500 motion-reduce:transition-none" />
      {moving
        ? Array.from({ length: beads }, (_, i) => (
            <circle key={`${beads}-${i}`} r={4} fill={ink}>
              <animateMotion path={d} dur={`${time}s`} begin={`${(-i * time) / beads}s`} repeatCount="indefinite" keyPoints={back ? "1;0" : "0;1"} keyTimes="0;1" calcMode="linear" />
            </circle>
          ))
        : null}
    </g>
  )
}

function Place({ icon: Icon, name, value, note, ink, className, children }: {
  icon: LucideIcon
  name: string
  value: number
  note: string
  ink: string
  className: string
  children?: React.ReactNode
}) {
  return (
    <div className={cn("absolute w-[34%] -translate-1/2 border bg-card p-2.5 shadow-raised sm:p-3", className)}>
      {children}
      <p className="relative flex items-center gap-1.5 text-xs text-muted-foreground">
        <Icon aria-hidden className="size-4 shrink-0" style={{ color: ink }} />
        {name}
      </p>
      <p className="relative mt-1 flex items-baseline gap-1 font-heading text-2xl leading-none font-semibold tracking-tight sm:text-3xl">
        <NumberTicker value={Math.abs(value)} duration={0.3} format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }} />
        <span className="text-xs font-medium text-muted-foreground">kW</span>
      </p>
      <p className="relative mt-1 text-xs whitespace-nowrap text-muted-foreground">{note}</p>
    </div>
  )
}

/** Sun on top, battery and grid at the sides, the house below: where the power goes in one hour. */
export function PowerFlow({ now }: { now: Hour }) {
  const root = React.useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const inView = useInView(root)
  const moving = inView && !still
  const fromSun = Math.min(now.sun, now.house)
  const charging = now.battery > 0.05
  const level = now.charge / BATTERY.size

  return (
    <div ref={root} className="relative mx-auto aspect-square w-full max-w-120">
      <svg aria-hidden viewBox="0 0 400 400" className="absolute inset-0 size-full overflow-visible">
        <Pipe moving={moving} ink="var(--chart-2)" power={fromSun} d="M200,60V340" />
        <Pipe moving={moving} ink="var(--chart-2)" power={charging ? now.battery : 0} d="M180,60V120H68V200" />
        <Pipe moving={moving} ink="var(--chart-2)" power={now.grid < 0 ? -now.grid : 0} d="M220,60V120H332V200" />
        <Pipe moving={moving} ink="var(--chart-3)" power={now.battery < 0 ? -now.battery : 0} d="M68,200V280H180V340" />
        <Pipe moving={moving} ink="var(--chart-1)" power={now.grid > 0 ? now.grid : 0} d="M332,200V280H220V340" />
      </svg>
      <Place icon={SunIcon} name="Sun" value={now.sun} note={now.sun > 0 ? "from the roof" : "it is dark"} ink="var(--chart-2)" className="top-[13%] left-1/2" />
      <Place icon={BatteryMediumIcon} name="Battery" value={now.battery} note={`${Math.round(level * 100)}% full`} ink="var(--chart-3)" className="top-1/2 left-[17%]">
        <span aria-hidden className="absolute inset-0 origin-bottom bg-chart-3/15 transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `scaleY(${level})` }} />
      </Place>
      <Place icon={UtilityPoleIcon} name="Grid" value={now.grid} note={now.grid > 0 ? "bought" : now.grid < 0 ? "sold" : "not needed"} ink="var(--chart-1)" className="top-1/2 left-[83%]" />
      <Place icon={HouseIcon} name="House" value={now.house} note="used right now" ink="var(--foreground)" className="top-[87%] left-1/2" />
    </div>
  )
}
