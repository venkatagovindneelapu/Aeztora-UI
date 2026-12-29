"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

/** One step on a sheet. When it is done it folds into a single line that says what was chosen. */
export function Step({
  number,
  title,
  state,
  summary,
  onChange,
  children,
}: {
  number: number
  title: string
  state: "done" | "now" | "next"
  /** The choice, shown when the step is folded. */
  summary?: React.ReactNode
  /** Opens the step again. */
  onChange?: () => void
  children?: React.ReactNode
}) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  const before = React.useRef(state)

  // Moves the keyboard to the step that just opened, so nobody is left on a button that is gone.
  React.useEffect(() => {
    if (before.current !== state && state === "now") heading.current?.focus()
    before.current = state
  }, [state])

  return (
    <section
      aria-current={state === "now" ? "step" : undefined}
      className={cn(
        "rounded-lg",
        state === "next" ? "" : "bg-card shadow-raised ring-1 ring-foreground/10"
      )}
    >
      <div className={cn("flex min-h-13 items-center gap-3 px-3 py-2 sm:px-4", state === "now" && "min-h-15")}>
        <span
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-medium tabular-nums",
            state === "now" && "bg-primary text-primary-foreground",
            state === "done" && "bg-success/12 text-success",
            state === "next" && "text-muted-foreground ring-1 ring-foreground/15"
          )}
        >
          {state === "done" ? <CheckIcon aria-hidden className="size-3.5" /> : number}
        </span>
        <h2
          ref={heading}
          tabIndex={-1}
          className={cn(
            "shrink-0 outline-none",
            state === "done" && "max-sm:sr-only",
            state === "now" ? "text-base font-semibold tracking-tight" : "text-sm text-muted-foreground"
          )}
        >
          {title}
        </h2>
        {state === "done" ? (
          <>
            <span className="min-w-0 flex-1 truncate text-sm font-medium">{summary}</span>
            <Button variant="ghost" size="sm" onClick={onChange} aria-label={`Change: ${title.toLowerCase()}`} className="-mr-1.5">
              Change
            </Button>
          </>
        ) : null}
      </div>
      {state === "now" ? (
        <div className="border-t motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-top-1 motion-safe:duration-200">
          {children}
        </div>
      ) : null}
    </section>
  )
}
