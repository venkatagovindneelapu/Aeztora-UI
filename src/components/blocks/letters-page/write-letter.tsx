"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

import { LIMIT, type Letter } from "./data"

const wordsIn = (text: string) => text.trim().split(/\s+/).filter(Boolean).length
const empty = { title: "", text: "", name: "", place: "" }

/** The form shows a printer's proof while you type, in the letters the paper will use. */
export function WriteLetter({ onSend }: { onSend: (letter: Letter) => void }) {
  const [draft, setDraft] = React.useState(empty)
  const [tried, setTried] = React.useState(false)
  const count = wordsIn(draft.text)
  const over = count > LIMIT
  const errors = {
    text: over
      ? `Take out ${count - LIMIT} words. There is room for ${LIMIT}.`
      : tried && count < 5
        ? "Write a sentence or two first."
        : undefined,
    name: tried && !draft.name.trim() ? "We print every letter with a name." : undefined,
  }
  const change =
    (key: keyof typeof empty) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setDraft((now) => ({ ...now, [key]: event.target.value }))

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        setTried(true)
        if (over || count < 5 || !draft.name.trim()) return
        onSend({
          id: `yours-${draft.title}-${count}`,
          title: draft.title.trim() || "To the editor",
          text: draft.text.trim(),
          name: draft.name.trim(),
          place: draft.place.trim() || "Skarness",
          agree: 0,
          age: -1,
          yours: true,
        })
        setDraft(empty)
        setTried(false)
      }}
      className="grid gap-4"
    >
      <Field>
        <FieldLabel htmlFor="letter-title">Title</FieldLabel>
        <Input id="letter-title" value={draft.title} onChange={change("title")} placeholder="Short and to the point" />
      </Field>
      <Field data-invalid={Boolean(errors.text)}>
        <div className="flex items-baseline justify-between">
          <FieldLabel htmlFor="letter-text">Your letter</FieldLabel>
          <span className={cn("text-xs tabular-nums", over ? "font-medium text-destructive" : "text-muted-foreground")}>
            {count} of {LIMIT} words
          </span>
        </div>
        <Textarea
          id="letter-text"
          rows={5}
          value={draft.text}
          onChange={change("text")}
          aria-invalid={Boolean(errors.text)}
          placeholder="What did we miss?"
          className="min-h-28"
        />
        <FieldError>{errors.text}</FieldError>
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field data-invalid={Boolean(errors.name)}>
          <FieldLabel htmlFor="letter-name">Name</FieldLabel>
          <Input id="letter-name" autoComplete="name" value={draft.name} onChange={change("name")} aria-invalid={Boolean(errors.name)} />
          <FieldError>{errors.name}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="letter-place">Street or island</FieldLabel>
          <Input id="letter-place" value={draft.place} onChange={change("place")} />
        </Field>
      </div>

      <div aria-hidden className="border border-dashed border-foreground/40 p-4">
        <p className="text-xs text-muted-foreground">Proof</p>
        <p className="mt-1 font-heading text-xl leading-6 font-semibold tracking-tight break-words">
          {draft.title || "Short and to the point"}
        </p>
        <p className={cn("mt-1.5 font-heading text-base leading-6 break-words", !draft.text && "text-muted-foreground")}>
          {draft.text || "Your letter appears here as it will be printed."}
        </p>
        {draft.name ? (
          <p className="mt-2 text-sm font-medium break-words">{draft.name}</p>
        ) : null}
      </div>

      <Button type="submit" size="lg">Send to the editor</Button>
    </form>
  )
}
