"use client"

import * as React from "react"

import { CopyButton } from "@/components/ui/copy-button"

import { managers } from "./data"

/** The command for the tool you use, ready to copy. */
export function InstallLine() {
  const [at, setAt] = React.useState(0)

  return (
    <div className="flex min-w-0 flex-1 items-center">
      <div role="group" aria-label="Package manager" className="-ml-2 flex shrink-0">
        {managers.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={index === at}
            onClick={() => setAt(index)}
            className="h-9 px-2 text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:text-foreground aria-pressed:underline aria-pressed:decoration-brand aria-pressed:decoration-2 aria-pressed:underline-offset-6"
          >
            {item.id}
          </button>
        ))}
      </div>
      <code className="ml-2 flex min-w-0 items-center gap-2 border-l pl-4 sm:ml-3">
        <span aria-hidden className="text-brand">
          $
        </span>
        <span className="truncate">{managers[at].line}</span>
      </code>
      <CopyButton value={managers[at].line} aria-label="Copy the install command" className="ml-1 shrink-0" />
    </div>
  )
}
