"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import { DOMAIN, lineWidth, tidy, type Verdict } from "./address"

/** The headline is the field. The type gets smaller as the address gets longer, so it always fills one line. */
export function AddressField({
  name,
  verdict,
  busy,
  onName,
}: {
  name: string
  verdict: Verdict
  busy: boolean
  onName: (name: string) => void
}) {
  const input = React.useRef<HTMLInputElement>(null)
  const shown = name || "yourname"
  const good = !busy && verdict.state === "free"
  const bad = !busy && (verdict.state === "taken" || verdict.state === "short")

  return (
    <div className="@container">
      <label
        htmlFor="claim-name"
        className="group block cursor-text"
        style={{ fontSize: `min(9.5rem, calc(96cqw / ${(lineWidth(shown + DOMAIN) + 0.1).toFixed(2)}))` }}
      >
        <span className="sr-only">Your address, before {DOMAIN}</span>
        <span className="flex min-h-[1.25em] items-baseline font-heading leading-[1.2] font-semibold tracking-[-0.035em] whitespace-pre">
          <span className="relative inline-grid min-w-[0.3em]">
            {/* Gives the field the width of its own text. */}
            <span aria-hidden className={cn("invisible", !name && "pr-[0.05em]")}>
              {shown}
            </span>
            <input
              ref={input}
              id="claim-name"
              value={name}
              onChange={(event) => onName(tidy(event.target.value))}
              placeholder="yourname"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-describedby="claim-verdict"
              aria-invalid={bad || undefined}
              className="absolute inset-0 w-[calc(100%+0.2em)] bg-transparent p-0 tracking-[inherit] text-foreground caret-brand outline-none placeholder:text-muted-foreground/50"
            />
          </span>
          <span aria-hidden className="text-muted-foreground/70">
            {DOMAIN}
          </span>
        </span>
      </label>
      <span aria-hidden className="relative mt-3 block h-1 bg-border">
        <span
          className={cn(
            "absolute inset-0 origin-left transition-transform duration-500 ease-out motion-reduce:transition-none",
            good ? "scale-x-100 bg-success" : bad ? "scale-x-100 bg-destructive" : "scale-x-[0.18] bg-foreground"
          )}
        />
      </span>
    </div>
  )
}
