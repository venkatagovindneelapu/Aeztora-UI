"use client"

import * as React from "react"
import { motion } from "motion/react"
import { CircleCheckIcon, OctagonXIcon, TriangleAlertIcon } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import type { Code } from "./data"

const safety = {
  fine: { icon: CircleCheckIcon, text: "You can leave it running", tone: "text-success" },
  careful: { icon: TriangleAlertIcon, text: "Do this today", tone: "text-warning" },
  stop: { icon: OctagonXIcon, text: "Switch it off now", tone: "text-destructive" },
}

/** The nearest pattern is a guess, so it never says that the boiler is safe. */
const unsure = { icon: TriangleAlertIcon, text: "Only a guess. Look at the lamps again first", tone: "text-warning" }

/** The article for one pattern of lights. The steps can be ticked. */
export function Fix({ code, exact }: { code: Code; exact: boolean }) {
  const [done, setDone] = React.useState<number[]>([])
  const { icon: Icon, text, tone } = exact ? safety[code.safe] : unsure
  const finished = done.length === code.steps.length

  return (
    <motion.article initial={{ y: 12 }} animate={{ y: 0 }} transition={{ type: "spring", bounce: 0, duration: 0.45 }} className="grid gap-x-12 gap-y-8 lg:grid-cols-[5fr_6fr]">
      <div>
        <p className={cn("flex items-center gap-2 text-sm font-medium", tone)}>
          <Icon className="size-4" aria-hidden />
          {text}
        </p>
        <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{code.title}</h2>
        <p className="mt-4 max-w-md text-pretty text-muted-foreground">{code.means}</p>
        <dl className="mt-6 max-w-md divide-y border-y text-sm">
          <div className="flex justify-between gap-6 py-2.5">
            <dt className="text-muted-foreground">Time</dt>
            <dd className="tabular-nums">{code.minutes} min</dd>
          </div>
          <div className="flex justify-between gap-6 py-2.5">
            <dt className="shrink-0 text-muted-foreground">You need</dt>
            <dd className="text-right text-balance">{code.need}</dd>
          </div>
        </dl>
      </div>
      <div>
        <ol className="border-t">
          {code.steps.map((step, index) => {
            const ticked = done.includes(index)
            return (
              <li key={step} className="border-b">
                <label className="flex cursor-pointer items-start gap-4 py-4 hover:bg-muted/40">
                  <span className={cn("w-7 shrink-0 font-heading text-2xl leading-6 font-semibold tabular-nums", ticked ? "text-muted-foreground" : "text-foreground")}>{index + 1}</span>
                  <span className={cn("flex-1 text-pretty transition-colors", ticked && "text-muted-foreground line-through decoration-foreground/30")}>{step}</span>
                  <Checkbox className="mt-1 mr-1" checked={ticked} onCheckedChange={(checked) => setDone(checked ? [...done, index] : done.filter((item) => item !== index))} />
                </label>
              </li>
            )
          })}
        </ol>
        <p aria-live="polite" className={cn("mt-4 text-sm text-pretty", finished ? "text-foreground" : "text-muted-foreground")}>
          <span className="font-medium text-foreground">{finished ? "All done. " : "If it comes back: "}</span>
          {code.after}
        </p>
      </div>
    </motion.article>
  )
}
