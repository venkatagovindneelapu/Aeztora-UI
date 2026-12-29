"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

import { GOOD, SHORTEST, type Trip } from "./data"
import { StarPicker } from "./star-picker"

export function ReviewForm({ trip, onCancel, onReview }: { trip: Trip; onCancel: () => void; onReview: (review: NonNullable<Trip["review"]>) => void }) {
  const id = React.useId()
  const [stars, setStars] = React.useState(0)
  const [good, setGood] = React.useState<string[]>([])
  const [text, setText] = React.useState("")
  const [checked, setChecked] = React.useState(false)
  const length = text.trim().length
  const missing = Math.max(0, SHORTEST - length)
  const problem = stars === 0 ? "Choose how many stars it gets." : missing ? "A few more words, so the next guest can use it." : null

  return (
    <form
      noValidate
      className="rounded-xl bg-card p-5 text-card-foreground shadow-raised ring-1 ring-foreground/10"
      onSubmit={(event) => {
        event.preventDefault()
        setChecked(true)
        if (!problem) onReview({ stars, good, text: text.trim() })
      }}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h4 className="font-medium">How was it at {trip.name}?</h4>
        <p className="text-sm text-muted-foreground tabular-nums">{trip.open}</p>
      </div>
      <div className="mt-2">
        <StarPicker value={stars} onValueChange={setStars} label={`Stars for ${trip.name}`} invalid={checked && stars === 0} />
      </div>
      <div role="group" aria-label="What was good" className="mt-4 flex flex-wrap gap-1.5">
        {GOOD.map((item) => {
          const on = good.includes(item)
          return (
            <button
              key={item}
              type="button"
              aria-pressed={on}
              onClick={() => setGood(on ? good.filter((other) => other !== item) : [...good, item])}
              className={cn("inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", on ? "border-brand bg-brand/10 font-medium text-foreground" : "hover:bg-muted")}
            >
              {on && <CheckIcon aria-hidden className="size-3.5 text-brand" />}
              {item}
            </button>
          )
        })}
      </div>
      <label htmlFor={id} className="mt-5 block text-sm font-medium">
        What should the next guest know?
      </label>
      <Textarea id={id} rows={3} value={text} aria-invalid={checked && missing > 0 ? true : undefined} aria-describedby={`${id}-note`} onChange={(event) => setText(event.target.value)} className="mt-2" placeholder="The jetty is slippery before nine, and the coffee is behind the flour." />
      <p id={`${id}-note`} role={checked && problem ? "alert" : undefined} className={cn("mt-2 text-sm tabular-nums", checked && problem ? "text-destructive" : "text-muted-foreground")}>
        {checked && problem ? problem : missing ? `At least ${SHORTEST} letters. ${missing} to go.` : "Everyone can read this. Your first name stands next to it."}
      </p>
      <div className="mt-4 flex gap-2">
        <Button type="submit" size="lg" className="px-4">
          Publish review
        </Button>
        <Button variant="ghost" size="lg" onClick={onCancel}>
          Later
        </Button>
      </div>
    </form>
  )
}
