"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { samplePhoto } from "@/lib/sample-photos"

import { hours, oven } from "./data"
import { OrderForm } from "./order-form"

function OneSeat() {
  const [mine, setMine] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <p className="max-w-sm text-sm leading-6 text-muted-foreground">
        Thursday 24 April, 18:00 to 21:30, $48. You make two loaves and take your own starter home. {mine ? "One seat is yours, two are left." : "Three of eight seats are left."}
      </p>
      <Button variant={mine ? "outline" : "default"} aria-pressed={mine} onClick={() => setMine(!mine)}>
        {mine ? <CheckIcon /> : null}
        {mine ? "Your seat is kept" : "Keep a seat"}
      </Button>
    </div>
  )
}

function Letter() {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  if (done)
    return (
      <p role="status" className="flex items-center gap-2 text-sm">
        <CheckIcon className="size-4 text-success" />
        Thank you. Marit reads the post at two, when the ovens are off.
      </p>
    )
  return (
    <form
      className="grid gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setDone(true)
      }}
    >
      <label htmlFor={id} className="text-sm text-muted-foreground">
        Your words, and how we reach you
      </label>
      <Textarea id={id} required rows={3} placeholder="Do you bake without salt?" />
      <Button type="submit" className="justify-self-end">
        Give it to Marit
      </Button>
    </form>
  )
}

/** What a link has to say, read in place. */
export function Answer({ id }: { id: string }) {
  if (id === "oven")
    return (
      <ul className="grid gap-4 sm:grid-cols-2">
        {oven.map((loaf) => (
          <li key={loaf.name} className="flex items-center gap-4 text-sm">
            <img src={samplePhoto(loaf.photo)} alt={loaf.alt} className="h-18 w-24 shrink-0 rounded-lg object-cover" />
            <span>
              <span className="block font-medium">{loaf.name}</span>
              <span className="block text-muted-foreground tabular-nums">{loaf.ready}</span>
              <span className="block text-muted-foreground tabular-nums">{loaf.left}</span>
            </span>
          </li>
        ))}
      </ul>
    )
  if (id === "order") return <OrderForm />
  if (id === "open")
    return (
      <dl className="grid gap-2 text-sm sm:grid-cols-3">
        {hours.map((line) => (
          <div key={line.days}>
            <dt className="text-muted-foreground">{line.days}</dt>
            <dd className="mt-0.5 font-medium tabular-nums">{line.time}</dd>
          </div>
        ))}
      </dl>
    )
  if (id === "class") return <OneSeat />
  if (id === "flour") return <p className="max-w-xl text-sm leading-6 text-muted-foreground">Rye from the Brandt farm, 9 km from the oven. Wheat from Lower Aske, stone milled every Monday. We buy whole fields, so the bread changes a little every summer.</p>
  if (id === "work") return <p className="max-w-xl text-sm leading-6 text-muted-foreground">One baker, four nights a week from 3:30, $27 an hour and all the bread you can carry. Come by after 13:00 and ask for Henrik. No letter needed.</p>
  return <Letter />
}
