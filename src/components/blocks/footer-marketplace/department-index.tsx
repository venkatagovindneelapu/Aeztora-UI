"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

import { index } from "./data"

const letters = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"]
const used = new Set(index.map(([name]) => name[0]))

/** Pick a letter and its departments stay bright. On a phone only that letter is shown, so the list stays short. */
export function DepartmentIndex() {
  const [letter, setLetter] = React.useState<string | null>(null)
  const shown = letter ?? "C"

  return (
    <nav aria-label="Departments from A to Z">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <h2 className="font-heading text-xl font-semibold tracking-tight">Every department, A to Z</h2>
        <div role="group" aria-label="First letter" className="-ml-2 flex flex-wrap sm:ml-0">
          {letters.map((option) => (
            <button
              key={option}
              type="button"
              disabled={!used.has(option)}
              aria-pressed={letter === option}
              onClick={() => setLetter(letter === option ? null : option)}
              className={cn(
                "flex size-8 items-center justify-center rounded-md text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:text-muted-foreground/40 aria-pressed:bg-foreground aria-pressed:text-background",
                option === shown && "max-sm:bg-foreground max-sm:text-background"
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-4 columns-2 gap-x-6 sm:columns-3 lg:columns-4 xl:columns-6">
        {index.map(([name, count]) => {
          const match = name[0] === shown
          return (
            <li key={name} className={cn("break-inside-avoid", !match && "max-sm:hidden")}>
              <a
                href="#category"
                className={cn(
                  "group flex h-8 items-center justify-between gap-2 rounded-sm text-sm outline-none transition-opacity duration-200 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:h-7",
                  letter && !match && "opacity-40 hover:opacity-100 focus-visible:opacity-100"
                )}
              >
                <span className="truncate group-hover:underline group-hover:underline-offset-4">{name}</span>
                <span className="text-xs text-muted-foreground tabular-nums">{count.toLocaleString("en-US")}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
