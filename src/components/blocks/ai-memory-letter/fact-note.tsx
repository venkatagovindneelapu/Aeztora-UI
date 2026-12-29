"use client"

import * as React from "react"
import { CheckIcon, EraserIcon, PencilIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import type { Fact } from "./data"

/** The note beside the letter: where a fact came from and what you can do about it. */
export function FactNote({
  fact,
  onSave,
  onConfirm,
  onForget,
}: {
  fact: Fact
  onSave: (value: string) => void
  onConfirm: () => void
  onForget: () => void
}) {
  const [draft, setDraft] = React.useState<string | null>(null)

  if (draft !== null)
    return (
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (draft.trim()) onSave(draft.trim())
          setDraft(null)
        }}
        onKeyDown={(event) => event.key === "Escape" && setDraft(null)}
      >
        <p className="text-sm text-muted-foreground">
          {fact.before}
          <span className="text-foreground">{draft || "…"}</span>
          {fact.after}
        </p>
        <Input autoFocus aria-label="The right words" value={draft} onChange={(event) => setDraft(event.target.value)} className="mt-3" />
        <div className="mt-2 flex gap-1.5">
          <Button type="submit" disabled={!draft.trim()}>
            Save
          </Button>
          <Button type="button" variant="ghost" onClick={() => setDraft(null)}>
            Cancel
          </Button>
        </div>
      </form>
    )

  return (
    <div>
      <p className="font-medium">{fact.guess ? "A guess. You never said this." : fact.source}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {fact.guess ? fact.source : fact.used === 0 ? "Not used yet" : fact.used === 1 ? "Used in 1 answer" : `Used in ${fact.used} answers`}
        <span className="mx-1.5" aria-hidden>
          ·
        </span>
        {fact.when}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {fact.guess ? (
          <Button onClick={onConfirm}>
            <CheckIcon data-icon="inline-start" />
            That is right
          </Button>
        ) : null}
        <Button variant="outline" onClick={() => setDraft(fact.value)}>
          <PencilIcon data-icon="inline-start" />
          Correct
        </Button>
        <Button variant="outline" onClick={onForget}>
          <EraserIcon data-icon="inline-start" />
          Forget
        </Button>
      </div>
    </div>
  )
}
