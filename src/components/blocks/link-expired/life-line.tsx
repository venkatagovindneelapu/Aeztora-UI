"use client"

import * as React from "react"
import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { Pattern } from "@/components/ui/pattern"

import { clock, first, hours, next, place, span } from "./data"

const at = (minutes: number) => ({ "--at": place(minutes) }) as React.CSSProperties
const piece = (from: number, to: number) => ({ "--at": place(from), "--long": span(from, to) }) as React.CSSProperties
/** On phones the line runs down, on wide screens across. */
const spot = "absolute max-sm:top-(--at) max-sm:left-0 sm:left-(--at) sm:top-0"
const bar = "absolute max-sm:top-(--at) max-sm:left-14 max-sm:h-(--long) max-sm:w-12 sm:left-(--at) sm:top-20 sm:h-16 sm:w-(--long)"

function Mark({ minutes, label, low, tone, className }: { minutes: number; label: string; low?: boolean; tone?: string; className?: string }) {
  return (
    <div className={cn(spot, "flex max-sm:w-full max-sm:items-center sm:h-52", low ? "sm:items-end" : "sm:items-start", className)} style={at(minutes)}>
      <span className={cn("absolute bg-foreground/60 max-sm:top-0 max-sm:left-12 max-sm:h-px max-sm:w-16 sm:left-0 sm:w-px", low ? "sm:top-18 sm:bottom-0" : "sm:top-0 sm:h-38", tone)} />
      <span className="flex flex-col leading-tight max-sm:-translate-y-1/2 max-sm:pl-32 sm:pl-2.5">
        <span className="font-mono text-sm font-medium tabular-nums">{clock(minutes)}</span>
        <span className="text-sm whitespace-nowrap text-muted-foreground">{label}</span>
      </span>
    </div>
  )
}

/** The life of the link, drawn to scale. */
export function LifeLine({ renewed }: { renewed: boolean }) {
  const calm = useReducedMotion()
  const grow = (delay: number) => (calm ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.5, delay } })

  return (
    <figure aria-label={`The first link was sent at ${clock(first.sent)}, worked until ${clock(first.ends)} and was opened at ${clock(first.opened)}.${renewed ? ` A new one works from ${clock(next.sent)} to ${clock(next.ends)}.` : ""}`}>
      <div aria-hidden className="relative h-[38rem] sm:h-60">
        {/* The track with a tick for every half hour. */}
        <div className="absolute bg-muted max-sm:inset-y-0 max-sm:left-14 max-sm:w-12 sm:inset-x-0 sm:top-20 sm:h-16" />
        {hours.map((minutes, index) => (
          <span key={minutes} style={at(minutes)} className={cn("absolute font-mono text-xs text-muted-foreground tabular-nums max-sm:top-(--at) max-sm:left-0 sm:top-[calc(100%-1rem)] sm:left-(--at)", index === 0 ? "" : index === hours.length - 1 ? "max-sm:-translate-y-full sm:-translate-x-full" : "max-sm:-translate-y-1/2 sm:-translate-x-1/2")}>
            {clock(minutes)}
          </span>
        ))}
        <motion.div {...grow(0.55)} className={cn(bar, "overflow-hidden border-y max-sm:border-x sm:border-y")} style={piece(first.ends, first.opened)}>
          <Pattern variant="diagonal" size={7} />
          <span className="absolute inset-0 hidden items-center justify-center sm:flex">
            <span className="bg-background px-2.5 py-1 text-sm font-medium tabular-nums">74 minutes too late</span>
          </span>
        </motion.div>
        <motion.div {...grow(0.1)} className={cn(bar, renewed ? "bg-foreground/45" : "bg-foreground")} style={piece(first.sent, first.ends)} />
        <Mark minutes={first.sent} label="Sent to you" />
        <Mark minutes={first.ends} label="Stopped working" low className="max-sm:-mt-px" />
        {renewed ? null : <Mark minutes={first.opened} label="You opened it" tone="bg-destructive" className="sm:[&>span:last-child]:-translate-x-full sm:[&>span:last-child]:items-end sm:[&>span:last-child]:pr-2.5" />}
        {renewed ? (
          <>
            <motion.div
              className={cn(bar, "origin-left bg-brand max-sm:origin-top")}
              style={piece(next.sent, next.ends)}
              initial={calm ? false : { scale: 0.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
            />
            <Mark minutes={next.sent} label="New link sent" tone="bg-brand" className="sm:[&>span:last-child]:-translate-x-full sm:[&>span:last-child]:items-end sm:[&>span:last-child]:pr-2.5" />
            <Mark minutes={next.ends} label="Works until" low tone="bg-brand" className="sm:[&>span:last-child]:-translate-x-full sm:[&>span:last-child]:items-end sm:[&>span:last-child]:pr-2.5" />
          </>
        ) : null}
      </div>
    </figure>
  )
}
