"use client"

import * as React from "react"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

/** Heights of the font, in parts of its size. Change them when you change the font. */
const lines = [
  { name: "Capitals", at: 0.71 },
  { name: "Small letters", at: 0.53 },
  { name: "Ground", at: 0 },
]

/** One letter, as large as the cell. The lines behind it are the ones it was drawn on. */
export function GiantLetter({ letter, weight, onWeight, className }: { letter: string; weight: number; onWeight: (weight: number) => void; className?: string }) {
  return (
    <article className={cn("@container relative flex min-w-0 flex-col justify-between overflow-hidden bg-background", className)}>
      <p className="flex justify-between p-5 text-sm sm:p-6"><span className="font-medium">Marl Grotesk</span><span className="text-muted-foreground">Letter {letter}</span></p>
      <div className="relative h-[84cqw] text-[100cqw] leading-none" aria-hidden>
        {lines.map((line) => (
          <span key={line.name} className="absolute inset-x-0 border-t border-dashed border-brand/60" style={{ bottom: `${line.at + 0.05}em` }}>
            <span className="absolute top-1 left-5 text-xs leading-none text-brand sm:left-6">{line.name}</span>
          </span>
        ))}
        <span className="absolute inset-x-0 text-center font-heading transition-[font-weight] duration-200 motion-reduce:transition-none" style={{ fontWeight: weight, bottom: "0.05em", height: "0.71em", lineHeight: "0.71em", fontSize: "1em" }}>
          <span className="inline-block" style={{ transform: "translateY(0.005em)" }}>{letter}</span>
        </span>
      </div>
      <div className="p-5 sm:p-6">
        <p className="flex justify-between text-sm"><span className="text-muted-foreground">Weight</span><span className="font-medium tabular-nums">{weight}</span></p>
        <Slider className="mt-3" aria-label="Weight" min={300} max={700} step={10} value={weight} onValueChange={(next) => onWeight(Array.isArray(next) ? next[0] : next)} />
      </div>
    </article>
  )
}

const sets = {
  small: [..."abcdefghijklmnopqrstuvwxyz"],
  large: [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"],
  signs: [..."0123456789&?!@%§£€$#*+=/()"],
}

export function LetterPicker({ letter, onLetter, weight, className }: { letter: string; onLetter: (letter: string) => void; weight: number; className?: string }) {
  const [set, setSet] = React.useState<keyof typeof sets>("small")
  return (
    <article className={cn("flex min-w-0 flex-col justify-between gap-4 bg-background p-5 sm:p-6", className)}>
      <SegmentedControl aria-label="Letters" value={set} onValueChange={(next) => setSet(next as keyof typeof sets)}>
        <SegmentedControlItem value="small">Small</SegmentedControlItem>
        <SegmentedControlItem value="large">Capitals</SegmentedControlItem>
        <SegmentedControlItem value="signs">Figures</SegmentedControlItem>
      </SegmentedControl>
      <div role="group" aria-label="Pick a letter" className="grid grid-cols-7 border-t border-l sm:grid-cols-13 lg:grid-cols-9">
        {sets[set].map((item) => (
          <button key={item} type="button" aria-pressed={letter === item} onClick={() => onLetter(item)} onPointerEnter={(event) => event.pointerType === "mouse" && onLetter(item)} className="aspect-square border-r border-b font-heading text-2xl leading-none outline-none focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ring aria-pressed:bg-foreground aria-pressed:text-background" style={{ fontWeight: weight }}>
            {item}
          </button>
        ))}
      </div>
    </article>
  )
}
