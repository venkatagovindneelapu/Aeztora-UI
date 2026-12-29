"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Switch } from "@/components/ui/switch"
import { BarrierForm } from "./barrier-form"
import { findings, sizes, tasks, ways, type WayId } from "./data"
import { TaskList } from "./task-list"

/** Turns every grey word into the full text colour and draws the lines darker. */
const strong = { "--muted-foreground": "var(--foreground)", "--border": "var(--foreground)", "--input": "var(--foreground)" } as React.CSSProperties

export function AccessibilityStatement() {
  const [way, setWay] = React.useState<WayId>("listen")
  const [size, setSize] = React.useState(1)
  const [contrast, setContrast] = React.useState(false)
  const chosen = ways.find((item) => item.id === way)!
  const good = tasks.filter((task) => findings[way][task.id].state === "works").length

  return (
    <section className="w-full bg-background py-14 text-foreground sm:py-20" style={contrast ? strong : undefined}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b pb-5">
          <p className="text-sm">Accessibility at Saltholm Ferries</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <SegmentedControl aria-label="Text size" value={String(size)} onValueChange={(value) => setSize(Number(value))}>
              {sizes.map((item) => (
                <SegmentedControlItem key={item.value} value={String(item.value)}>
                  {item.name}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <label className="flex min-h-8 cursor-pointer items-center gap-2.5">
              <Switch checked={contrast} onCheckedChange={setContrast} />
              Stronger contrast
            </label>
          </div>
        </div>

        <div className="hyphens-auto" style={{ zoom: size }}>
          <div className={cn("grid gap-x-14 gap-y-10 pt-10", size === 1 && "lg:grid-cols-[22rem_minmax(0,1fr)]")}>
            <div>
              <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance">How do you use this site?</h1>
              <fieldset className="mt-6 border-t">
                <legend className="sr-only">The way you use this site</legend>
                {ways.map((item) => (
                  <label
                    key={item.id}
                    className={cn("relative flex min-h-12 cursor-pointer items-center gap-3 border-b text-xl tracking-tight transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/50", item.id === way ? "font-semibold" : "text-muted-foreground hover:text-foreground")}
                  >
                    <input type="radio" name="accessibility-way" className="sr-only" checked={item.id === way} onChange={() => setWay(item.id)} />
                    <span aria-hidden className={cn("h-5 w-1 shrink-0 transition-transform duration-200", item.id === way ? "bg-foreground" : "scale-y-0 bg-foreground")} />
                    {item.name}
                  </label>
                ))}
              </fieldset>
            </div>
            <div className="@container min-w-0">
              <h2 aria-live="polite" className="font-heading text-2xl font-semibold tracking-tight text-balance @lg:text-3xl">
                {good === tasks.length ? "Then all five things work." : `Then ${good} of ${tasks.length} things work, and we know about the rest.`}
              </h2>
              <div className="mt-6">
                <TaskList way={way} />
              </div>
            </div>
          </div>

          <div className={cn("mt-16 grid gap-x-14 gap-y-12 border-t pt-10", size === 1 && "lg:grid-cols-[22rem_minmax(0,1fr)]")}>
            <div>
              <h2 className="font-heading text-2xl font-semibold tracking-tight">Where we stand</h2>
              <p className="mt-3 text-pretty text-muted-foreground">Our goal is WCAG 2.2, level AA. We are not there yet. The points above are what is missing.</p>
              <p className="mt-3 text-pretty text-muted-foreground">Four people tested the site in November 2026, each in the way they use it every day. They were paid for it. We ask them again in May 2027.</p>
              <p className="mt-3 text-pretty text-muted-foreground">
                Rather talk? Moira answers on weekdays from 9 to 16:{" "}
                <a href="mailto:access@saltholm.example" className="font-medium wrap-anywhere text-foreground underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                  access@saltholm.example
                </a>
              </p>
            </div>
            <div className="max-w-xl">
              <h2 className="mb-5 font-heading text-2xl font-semibold tracking-tight">Something we do not know about?</h2>
              <BarrierForm way={chosen.name} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
