"use client"

import * as React from "react"
import { DeleteIcon, PhoneIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "back", "0", "call"]

/** Twelve large keys. They also go down when people type on their own keyboard. */
export function Keypad({
  pressed,
  ready,
  empty,
  onDigit,
  onBack,
}: {
  pressed: string
  ready: boolean
  empty: boolean
  onDigit: (digit: string) => void
  onBack: () => void
}) {
  return (
    <div role="group" aria-label="Keypad" className="grid h-full min-h-[26rem] grid-cols-3 grid-rows-4 gap-px bg-border">
      {keys.map((key) => {
        const down = pressed === key
        const face = cn(
          "flex items-center justify-center bg-background font-heading text-4xl font-medium tracking-tight outline-none transition-[background-color,color] duration-150 select-none focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:ring-inset sm:text-6xl dark:bg-card",
          "hover:bg-muted active:bg-foreground active:text-background dark:hover:bg-muted dark:active:bg-foreground",
          down && "bg-foreground text-background duration-0 dark:bg-foreground"
        )
        if (key === "call")
          return (
            <button key={key} type="submit" aria-label="Ask for the call" className={cn(face, ready ? "bg-success text-background hover:bg-success/85 dark:bg-success dark:hover:bg-success/85" : "text-muted-foreground")}>
              <PhoneIcon className="size-8 sm:size-10" />
            </button>
          )
        if (key === "back")
          return (
            <button key={key} type="button" aria-label="Delete the last digit" disabled={empty} onClick={onBack} className={cn(face, "text-muted-foreground disabled:pointer-events-none disabled:text-muted-foreground/40")}>
              <DeleteIcon className="size-8 sm:size-10" />
            </button>
          )
        return (
          <button key={key} type="button" onClick={() => onDigit(key)} className={face}>
            {key}
          </button>
        )
      })}
    </div>
  )
}
