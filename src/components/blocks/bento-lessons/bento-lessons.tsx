"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { ClockTask } from "./clock-task"
import { Compass, Fractions, Money, Spelling, Times } from "./small-tasks"

const tasks = ["Fractions", "Times tables", "Time", "Spelling", "Money", "Maps"]

export function BentoLessons() {
  const [done, setDone] = React.useState<string[]>([])
  const task = (name: string) => ({ done: done.includes(name), onDone: () => setDone((list) => (list.includes(name) ? list : [...list, name])) })

  return (
    <section className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-px border bg-border sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col justify-between gap-8 bg-background p-5 sm:col-span-2 sm:p-8">
            <h2 className="max-w-md font-heading text-4xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-5xl">Six lessons before the school bus comes</h2>
            <div>
              <ol className="grid grid-cols-6 gap-1.5" aria-hidden>
                {tasks.map((name) => (
                  <li key={name} className={cn("flex h-9 items-center justify-center border transition-colors duration-300", done.includes(name) ? "border-success bg-success/20" : "border-dashed border-foreground/30")}>
                    <span className={cn("size-3 rounded-full transition-[scale] duration-300 motion-reduce:transition-none", done.includes(name) ? "scale-100 bg-success" : "scale-50 bg-foreground/30")} />
                  </li>
                ))}
              </ol>
              <p aria-live="polite" className="mt-3 text-sm text-muted-foreground">
                {done.length === 6 ? "All six. Put your coat on." : done.length ? `${done.length} of 6 stamped. The bus is at the bakery.` : "Solve one to get your first stamp."}
              </p>
            </div>
          </div>
          <Fractions {...task("Fractions")} />
          <Times {...task("Times tables")} />
          <ClockTask {...task("Time")} className="sm:col-span-2 lg:row-span-2" />
          <Spelling {...task("Spelling")} className="sm:col-span-2" />
          <Money {...task("Money")} />
          <Compass {...task("Maps")} />
        </div>
      </div>
    </section>
  )
}
