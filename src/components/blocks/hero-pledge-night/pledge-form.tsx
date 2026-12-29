"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { dateOf, type Gift, PRICE } from "./year"

/** One night: who has it, or the two fields that light it. */
export function PledgeForm({ day, gift, mine, onLight }: { day: number; gift?: Gift; mine: boolean; onLight: (gift: Gift) => void }) {
  const id = React.useId()
  const [from, setFrom] = React.useState("")
  const [note, setNote] = React.useState("")

  return (
    <div className="grid items-end gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
      <div aria-live="polite">
        <p className="text-sm text-muted-foreground">{gift ? (mine ? "Lit by you" : "Lit") : "Still dark"}</p>
        <h2 className="font-heading text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">{dateOf(day)}</h2>
      </div>
      {gift ? (
        <p className="text-lg leading-snug text-pretty sm:text-xl">
          <span className="font-medium">{gift.from}</span>
          {gift.note && <span className="text-muted-foreground">, {gift.note}</span>}
        </p>
      ) : (
        <form
          className="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_auto]"
          onSubmit={(event) => {
            event.preventDefault()
            onLight({ from: from.trim() || "No name", note: note.trim() })
          }}
        >
          <div className="grid gap-1.5">
            <Label htmlFor={`${id}-from`}>From</Label>
            <Input id={`${id}-from`} value={from} onChange={(event) => setFrom(event.target.value)} placeholder="Your name, or leave it" maxLength={28} className="h-11 text-base" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor={`${id}-note`}>A few words</Label>
            <Input id={`${id}-note`} value={note} onChange={(event) => setNote(event.target.value)} placeholder="Why this night" maxLength={60} className="h-11 text-base" />
          </div>
          <Button type="submit" size="lg" className="h-11 px-5 text-base">
            Light it for €{PRICE}
          </Button>
        </form>
      )}
    </div>
  )
}
