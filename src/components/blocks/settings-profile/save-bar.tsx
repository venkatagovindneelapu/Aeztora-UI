"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"

/** Rises under the form while there is something to save, and says so when it is done. */
export function SaveBar({
  changes,
  problems,
  saved,
  onDiscard,
}: {
  changes: number
  problems: number
  saved: boolean
  onDiscard: () => void
}) {
  const open = changes > 0 || saved

  return (
    <div className="pointer-events-none sticky bottom-0 z-20 mx-auto grid w-full max-w-5xl gap-x-16 px-3 pb-4 sm:px-5 sm:pb-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div
        inert={!open}
        className={cn(
          "flex min-h-11 items-center gap-2 rounded-xl bg-popover py-1.5 pr-1.5 pl-4 text-sm text-popover-foreground shadow-floating ring-1 ring-foreground/10 transition-[translate,opacity] duration-200 ease-out motion-reduce:transition-opacity",
          open
            ? "pointer-events-auto"
            : "translate-y-3 opacity-0 motion-reduce:translate-y-0"
        )}
      >
        <p role="status" className="mr-auto flex min-w-0 items-center gap-2">
          {saved ? (
            <>
              <CheckIcon aria-hidden className="size-4 text-success" />
              Profile saved
            </>
          ) : problems ? (
            <span className="text-destructive">
              {problems === 1 ? "1 field needs a fix" : `${problems} fields need a fix`}
            </span>
          ) : (
            `${Math.max(changes, 1)} unsaved ${changes > 1 ? "changes" : "change"}`
          )}
        </p>
        {saved ? null : (
          <>
            <Button type="button" variant="ghost" onClick={onDiscard}>
              Discard
            </Button>
            <Button type="submit">Save changes</Button>
          </>
        )}
      </div>
    </div>
  )
}
