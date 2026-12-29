"use client"

import * as React from "react"
import { CheckIcon, PlayIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { log, type Tone } from "./data"

const marks: Record<Tone, React.ReactNode> = {
  plain: (
    <span className="size-1.5 rounded-full bg-muted-foreground/50 ring-3 ring-background" />
  ),
  bad: <XIcon className="size-4 bg-background text-destructive" />,
  good: <CheckIcon className="size-4 bg-background text-success" />,
}

/** The whole life of one job. It is finished on arrival; the button plays it back at its real speed. */
export function RunLog() {
  const [shown, setShown] = React.useState(log.length)
  const running = shown < log.length

  React.useEffect(() => {
    if (!running) return
    const wait = shown === 0 ? 0 : log[shown].at - log[shown - 1].at
    // Steps a few milliseconds apart would land as one, so each gets a moment.
    const timer = setTimeout(() => setShown(shown + 1), Math.max(wait, 220))
    return () => clearTimeout(timer)
  }, [running, shown])

  return (
    <div className="flex flex-col border-t">
      <div className="flex h-12 items-center justify-between gap-4 border-b px-5">
        <h2 className="text-sm font-medium">What happens to one job</h2>
        <Button
          variant="outline"
          size="sm"
          disabled={running}
          onClick={() => setShown(0)}
          className="w-18"
        >
          {running ? null : <PlayIcon data-icon="inline-start" />}
          {running ? "Running" : "Run"}
        </Button>
      </div>
      <ol className="flex-1 px-5 py-4 text-sm" aria-live="polite">
        {log.map((entry, i) => (
          <li
            key={entry.at}
            aria-hidden={i >= shown || undefined}
            className={cn(
              "group grid grid-cols-[1rem_minmax(0,1fr)_auto] gap-x-3 pb-4 transition-opacity duration-200 last:pb-0 motion-reduce:transition-none",
              i >= shown && "opacity-0"
            )}
          >
            {/* The line runs from this mark to the next one, and stops at the last. */}
            <span className="relative flex h-5 items-center justify-center before:absolute before:top-2.5 before:left-1/2 before:h-13 before:w-px before:-translate-x-1/2 before:bg-border group-last:before:hidden">
              <span aria-hidden className="relative flex">
                {marks[entry.tone]}
              </span>
            </span>
            <span className="grid leading-5">
              <span
                className={cn(
                  "font-medium",
                  entry.tone === "bad" && "text-destructive",
                  entry.tone === "good" && "text-success"
                )}
              >
                {entry.text}
              </span>
              <span className="text-muted-foreground">{entry.detail}</span>
            </span>
            <span className="font-mono text-xs leading-5 text-muted-foreground tabular-nums">
              {(entry.at / 1000).toFixed(3)} s
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
