"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"

import { samplePhoto } from "@/lib/sample-photos"

import { money, steps } from "./data"
import { TotalBar } from "./total-bar"

export function BundleBuilder() {
  const [picks, setPicks] = React.useState<Record<string, string | undefined>>({ water: "gooseneck", brew: "dripper" })
  const [added, setAdded] = React.useState(false)
  const picked = steps.map((step) => step.choices.find(({ id }) => id === picks[step.id]))

  function pick(step: string, choice: string) {
    setAdded(false)
    setPicks({ ...picks, [step]: picks[step] === choice ? undefined : choice })
  }

  function add() {
    setAdded(true)
    // Tells the header how many things went in. Connect your own cart here.
    window.dispatchEvent(new CustomEvent("cart:add", { detail: picked.filter(Boolean).length }))
  }

  return (
    <section className="mx-auto w-full max-w-7xl bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8 lg:py-10">
      <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">Build the whole set</h2>
      <p className="mt-1.5 text-muted-foreground">One from each column. Every piece you add makes all of them cheaper.</p>

      <div className="mt-5 grid gap-x-3 gap-y-6 lg:grid-cols-4">
        {steps.map((step, at) => (
          <fieldset key={step.id} className="min-w-0">
            <legend className="flex w-full items-center gap-2.5 pb-2.5 text-sm font-medium">
              <span className={cn("flex size-6 items-center justify-center rounded-sm text-xs font-semibold tabular-nums transition-colors", picks[step.id] ? "bg-brand text-brand-foreground" : "bg-muted text-muted-foreground")}>{at + 1}</span>
              {step.title}
            </legend>
            <div className="grid gap-2 max-lg:-mx-4 max-lg:auto-cols-[15rem] max-lg:grid-flow-col max-lg:overflow-x-auto max-lg:px-4 max-lg:py-1 max-lg:[scrollbar-width:none] sm:max-lg:mx-0 sm:max-lg:auto-cols-fr sm:max-lg:px-0">
              {step.choices.map((choice) => {
                const on = picks[step.id] === choice.id
                return (
                  <button
                    key={choice.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => pick(step.id, choice.id)}
                    className="group relative flex items-center gap-3 rounded-lg border bg-card p-2 pr-3 text-left text-sm outline-none transition-[border-color,background-color] hover:border-foreground/40 focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-foreground aria-pressed:shadow-raised"
                  >
                    <span className="relative size-18 shrink-0 overflow-hidden rounded-md bg-muted">
                      <img src={samplePhoto(choice.photo)} alt="" className="size-full object-cover" />
                      <span aria-hidden className={cn("absolute top-1 left-1 flex size-5 items-center justify-center rounded-sm bg-foreground text-background transition-[opacity,scale] duration-150 motion-reduce:transition-none", on ? "scale-100 opacity-100" : "scale-75 opacity-0")}>
                        <CheckIcon className="size-3.5" />
                      </span>
                    </span>
                    <span className="min-w-0">
                      <span className="block font-medium">{choice.name}</span>
                      <span className="block text-xs text-muted-foreground">{choice.note}</span>
                      <span className="mt-1.5 block font-medium tabular-nums">{money(choice.price)}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <TotalBar picked={picked} added={added} onAdd={add} />
    </section>
  )
}
