"use client"

import * as React from "react"
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

const round = (value: number) => Math.round(value * 100) / 100

/** A rosette like the ones on old bank notes: one line that goes around and swings in and out. */
function rosette(petals: number, inner: number, outer: number) {
  const steps = petals * 12
  const points = Array.from({ length: steps }, (_, at) => {
    const angle = (at / steps) * Math.PI * 2
    const radius = inner + ((outer - inner) * (1 + Math.cos(angle * petals))) / 2
    return `${round(50 + radius * Math.sin(angle))} ${round(50 - radius * Math.cos(angle))}`
  })
  return `M${points.join("L")}Z`
}

/** A row of seals. */
function TrustSeals({ size = "default", className, ...props }: React.ComponentProps<"ul"> & { /** Small suits a footer. */ size?: "sm" | "default" }) {
  return <ul data-slot="trust-seals" data-size={size} className={cn("group/seals flex w-full min-w-0 flex-wrap items-start justify-center gap-x-2 gap-y-5 data-[size=sm]:justify-start data-[size=sm]:gap-x-4 data-[size=sm]:gap-y-3", className)} {...props} />
}

/** One seal. Press it to read who checked it, when, and what that means. */
function TrustSeal({
  icon,
  title,
  note,
  petals = 24,
  facts,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & {
  /** Stands in the middle of the seal. */
  icon: React.ReactNode
  /** What was checked. */
  title: string
  /** A short line under the title, such as a year. */
  note?: string
  /** Number of waves in the engraving. Give every seal its own. */
  petals?: number
  /** Who, when, until when. Shown as a small table. */
  facts?: { label: string; value: string }[]
  /** One or two sentences about what it means for a customer. */
  children: React.ReactNode
}) {
  return (
    <li data-slot="trust-seal" className={cn("min-w-0", className)} {...props}>
      <Popover>
        <PopoverTrigger className="group/seal flex w-32 cursor-pointer flex-col items-center gap-3 rounded-lg p-2 text-center text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 group-data-[size=sm]/seals:w-auto group-data-[size=sm]/seals:flex-row group-data-[size=sm]/seals:gap-2.5 group-data-[size=sm]/seals:text-left">
          <span className="relative flex size-20 shrink-0 items-center justify-center group-data-[size=sm]/seals:size-11">
            <svg
              aria-hidden
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              className="absolute inset-0 size-full text-foreground/55 transition-[rotate,color] duration-700 ease-out group-hover/seal:rotate-30 group-hover/seal:text-foreground group-data-popup-open/seal:rotate-30 group-data-popup-open/seal:text-foreground motion-reduce:transition-none"
            >
              <path d={rosette(petals, 40, 49)} strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <path d={rosette(petals, 49, 40)} strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <circle cx="50" cy="50" r="36" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <circle cx="50" cy="50" r="33" strokeWidth="1" strokeDasharray="1 3" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="relative [&_svg]:size-7 [&_svg]:stroke-[1.5] group-data-[size=sm]/seals:[&_svg]:size-4">{icon}</span>
          </span>
          <span className="min-w-0">
            <span className="block leading-5 font-medium text-balance">{title}</span>
            {note ? <span className="block text-xs text-muted-foreground tabular-nums">{note}</span> : null}
          </span>
        </PopoverTrigger>
        <PopoverContent className="w-72 gap-0 p-0">
          <div className="p-4">
            <PopoverTitle className="font-medium">{title}</PopoverTitle>
            <PopoverDescription className="mt-1 text-pretty text-muted-foreground">{children}</PopoverDescription>
          </div>
          {facts?.length ? (
            <dl className="divide-y border-t text-xs">
              {facts.map((fact) => (
                <div key={fact.label} className="flex justify-between gap-4 px-4 py-2">
                  <dt className="text-muted-foreground">{fact.label}</dt>
                  <dd className="text-right font-medium tabular-nums">{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </PopoverContent>
      </Popover>
    </li>
  )
}

export { TrustSeal, TrustSeals }
