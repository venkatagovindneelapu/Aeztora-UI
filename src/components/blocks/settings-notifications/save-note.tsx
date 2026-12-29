"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { Spinner } from "@/components/ui/spinner"

export type SaveState = "idle" | "saving" | "saved"

/** Every change saves itself. Call `save` after one, and the note follows it. */
export function useAutoSave() {
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const [state, setState] = React.useState<SaveState>("idle")

  React.useEffect(() => () => clearTimeout(timer.current), [])

  function save() {
    clearTimeout(timer.current)
    setState("saving")
    // Your request goes here. Go back to the old value and say so if it fails.
    timer.current = setTimeout(() => setState("saved"), 500)
  }

  return { state, save }
}

export function SaveNote({ state }: { state: SaveState }) {
  return (
    <p
      role="status"
      className="flex h-8 items-center gap-1.5 text-sm text-muted-foreground"
    >
      {state === "saving" ? (
        <>
          <Spinner aria-hidden role={undefined} className="size-3.5" />
          Saving
        </>
      ) : state === "saved" ? (
        <>
          <CheckIcon aria-hidden className="size-3.5 text-success" />
          Saved
        </>
      ) : null}
    </p>
  )
}
