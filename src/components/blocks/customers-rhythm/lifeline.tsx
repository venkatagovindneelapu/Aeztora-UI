"use client"

import { motion } from "motion/react"

import { cn } from "@/lib/utils"

import { at, lastOf, lateBy, months, nextDay, TO, type Cafe } from "./data"

/** One customer as a line. Every order is a bead, larger when more was bought. The hollow bead is where the next one belongs. */
export function Lifeline({ cafe, calm }: { cafe: Cafe; calm: boolean }) {
  const last = lastOf(cafe).day
  const next = nextDay(cafe)
  const late = lateBy(cafe) > 0
  return (
    <div aria-hidden className="relative h-10">
      {months.map((month) => (
        <span key={month.name} className="absolute inset-y-0 w-px bg-foreground/5" style={{ left: `${at(month.day)}%` }} />
      ))}
      {/* The rows touch, so these pieces make one line for today through every customer. */}
      <span className="absolute inset-y-0 w-px bg-brand lg:-inset-y-2" style={{ left: `${at(0)}%` }} />
      <span className="absolute top-1/2 h-px bg-foreground/25" style={{ left: `${at(cafe.orders[0].day)}%`, right: `${100 - at(last)}%` }} />
      {late ? (
        <motion.span
          className="absolute top-1/2 h-0.5 origin-left -translate-y-1/2 bg-warning"
          style={{ left: `${at(last)}%`, right: `${100 - at(0)}%` }}
          initial={calm ? false : { scaleX: 0.3 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        />
      ) : (
        <span className="absolute top-1/2 border-t border-dashed border-foreground/25" style={{ left: `${at(last)}%`, right: `${100 - at(Math.min(next, TO))}%` }} />
      )}
      {cafe.orders.map((order, index) => {
        const size = 6 + Math.min(10, order.kilos / 4)
        return (
          <motion.span
            key={order.day}
            className={cn("absolute top-1/2 rounded-full bg-foreground", order.day === 0 && "bg-success")}
            style={{ left: `${at(order.day)}%`, width: size, height: size, x: "-50%", y: "-50%" }}
            initial={calm ? false : { scale: 0.35 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 22, delay: index * 0.025 }}
          />
        )
      })}
      <span
        className={cn("absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] bg-background", late ? "border-warning" : "border-muted-foreground")}
        style={{ left: `${at(Math.min(next, TO - 1))}%` }}
      />
    </div>
  )
}
