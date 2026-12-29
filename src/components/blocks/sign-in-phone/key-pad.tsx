"use client"

import * as React from "react"
import { ArrowRightIcon, DeleteIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const letters = ["", "", "ABC", "DEF", "GHI", "JKL", "MNO", "PQRS", "TUV", "WXYZ"]
const key =
  "relative flex h-16 flex-col items-center justify-center bg-background outline-none select-none transition-colors duration-150 hover:bg-muted focus-visible:z-1 focus-visible:ring-3 focus-visible:ring-ring/60 active:bg-foreground active:text-background sm:h-24"

/** Twelve keys. The last one is the main button of the page. */
export function KeyPad({ onDigit, onDelete, onGo, goLabel, ready }: {
  onDigit: (digit: string) => void
  onDelete: () => void
  onGo: () => void
  goLabel: string
  ready: boolean
}) {
  return (
    <div role="group" aria-label="Key pad" className="grid grid-cols-3 gap-px border bg-border">
      {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((digit) => (
        <button key={digit} type="button" aria-label={digit} className={cn(key, "group/key")} onClick={() => onDigit(digit)}>
          <span className="font-heading text-2xl leading-none font-medium tabular-nums sm:text-4xl">{digit}</span>
          <span className="mt-1 h-3 font-mono text-[0.625rem] leading-3 tracking-widest text-muted-foreground group-active/key:text-background sm:mt-1.5">{letters[Number(digit)]}</span>
        </button>
      ))}
      <button type="button" aria-label="Delete last digit" className={key} onClick={onDelete}>
        <DeleteIcon className="size-6 text-muted-foreground" />
      </button>
      <button type="button" aria-label="0" className={key} onClick={() => onDigit("0")}>
        <span className="font-heading text-2xl leading-none font-medium tabular-nums sm:text-4xl">0</span>
      </button>
      <button
        type="button"
        onClick={onGo}
        className={cn(
          key,
          "flex-row gap-2 px-2 text-sm font-medium sm:text-base",
          ready ? "bg-brand text-brand-foreground hover:bg-brand/90 active:bg-brand/80 active:text-brand-foreground" : "text-muted-foreground"
        )}
      >
        {goLabel}
        <ArrowRightIcon className="size-4 shrink-0" />
      </button>
    </div>
  )
}
