"use client"

import * as React from "react"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

/** A line to type in. Size and spacing work on the same words. */
export function Tester({ weight, className }: { weight: number; className?: string }) {
  const [words, setWords] = React.useState("Seven quiet foxes jog by the pond")
  const [size, setSize] = React.useState(76)
  const [space, setSpace] = React.useState(-3)
  const id = React.useId()
  const one = (next: number | readonly number[]) => (typeof next === "number" ? next : next[0])
  return (
    <article className={cn("@container flex min-w-0 flex-col justify-between bg-background p-5 sm:p-6", className)}>
      <label htmlFor={id} className="text-sm text-muted-foreground">Type over this</label>
      <textarea
        id={id}
        value={words}
        onChange={(event) => setWords(event.target.value)}
        spellCheck={false}
        rows={2}
        className="my-3 [field-sizing:content] min-h-[2em] w-full resize-none overflow-hidden bg-transparent font-heading leading-[0.98] caret-brand outline-none"
        style={{ fontWeight: weight, fontSize: `min(${size}px, ${(size / 5.2).toFixed(1)}cqw)`, letterSpacing: `${space / 100}em` }}
      />
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        <div>
          <p className="flex justify-between text-sm"><span className="text-muted-foreground">Size</span><span className="font-medium tabular-nums">{size}</span></p>
          <Slider className="mt-3" aria-label="Size" min={40} max={112} value={size} onValueChange={(next) => setSize(one(next))} />
        </div>
        <div>
          <p className="flex justify-between text-sm"><span className="text-muted-foreground">Spacing</span><span className="font-medium tabular-nums">{space > 0 ? `+${space}` : space}</span></p>
          <Slider className="mt-3" aria-label="Spacing" min={-8} max={12} value={space} onValueChange={(next) => setSpace(one(next))} />
        </div>
      </div>
    </article>
  )
}

const bill = [["Two coffees", "11.70"], ["Rye loaf", "4.15"], ["Paper", "2.90"], ["Tram home", "3.11"]]

/** The same figures twice: each as wide as it likes, or all equally wide for a table. */
export function Figures({ className }: { className?: string }) {
  const [kind, setKind] = React.useState("table")
  return (
    <article className={cn("flex min-w-0 flex-col justify-between gap-5 bg-foreground p-5 text-background sm:p-6", className)}>
      <dl className={cn("font-heading text-2xl font-medium tracking-tight sm:text-3xl", kind === "table" ? "tabular-nums" : "proportional-nums")}>
        {bill.map(([name, value]) => (
          <div key={name} className="flex justify-between gap-3 border-b border-background/25 py-1.5"><dt className="truncate">{name}</dt><dd>{value}</dd></div>
        ))}
        <div className="flex justify-between gap-3 py-1.5 font-semibold"><dt>Together</dt><dd>21.86</dd></div>
      </dl>
      <div role="group" aria-label="Width of the figures" className="grid grid-cols-2 border border-background/40 text-sm font-medium">
        {[["table", "In columns"], ["text", "In a sentence"]].map(([id, name]) => (
          <button key={id} type="button" aria-pressed={kind === id} onClick={() => setKind(id)} className="h-9 outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring aria-pressed:bg-background aria-pressed:text-foreground">{name}</button>
        ))}
      </div>
    </article>
  )
}

export function Weights({ weight, onWeight, className }: { weight: number; onWeight: (weight: number) => void; className?: string }) {
  const weights = [[300, "Light"], [400, "Regular"], [500, "Medium"], [600, "Strong"], [700, "Bold"]] as const
  return (
    <article className={cn("grid min-w-0 bg-background", className)}>
      {weights.map(([value, name]) => (
        <button key={value} type="button" aria-pressed={weight === value} onClick={() => onWeight(value)} className="group flex items-center justify-between gap-3 border-b px-5 py-2.5 text-left outline-none last:border-b-0 hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset aria-pressed:bg-muted sm:px-6">
          <span className="font-heading text-4xl leading-none tracking-tight transition-[translate] duration-200 group-hover:translate-x-1.5 motion-reduce:transition-none" style={{ fontWeight: value }}>{name}</span>
          <span className="text-sm text-muted-foreground tabular-nums">{value}</span>
        </button>
      ))}
    </article>
  )
}
