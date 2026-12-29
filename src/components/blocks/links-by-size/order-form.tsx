"use client"

import * as React from "react"
import { CheckIcon, MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { loaves } from "./data"

const money = (value: number) => `$${value.toFixed(2)}`

/** A small order for Saturday, paid at the counter. This sample sends nothing. */
export function OrderForm() {
  const [count, setCount] = React.useState<Record<string, number>>({ rye: 1 })
  const [done, setDone] = React.useState(false)
  const pieces = loaves.reduce((all, loaf) => all + (count[loaf.id] ?? 0), 0)
  const sum = loaves.reduce((all, loaf) => all + (count[loaf.id] ?? 0) * loaf.price, 0)

  const change = (id: string, by: number) => setCount((all) => ({ ...all, [id]: Math.min(12, Math.max(0, (all[id] ?? 0) + by)) }))

  if (done)
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
        <p role="status" className="flex items-center gap-2">
          <CheckIcon className="size-4 text-success" />
          {pieces} {pieces === 1 ? "piece" : "pieces"} for Saturday, {money(sum)} at the counter
        </p>
        <Button variant="outline" onClick={() => setDone(false)}>
          Change it
        </Button>
      </div>
    )

  return (
    <div>
      <ul className="divide-y text-sm">
        {loaves.map((loaf) => (
          <li key={loaf.id} className="flex items-center gap-3 py-2 first:pt-0">
            <span className="flex-1">{loaf.name}</span>
            <span className="text-muted-foreground tabular-nums">{money(loaf.price)}</span>
            <span className="flex items-center">
              <Button variant="outline" size="icon" aria-label={`One ${loaf.name} less`} disabled={!count[loaf.id]} onClick={() => change(loaf.id, -1)}>
                <MinusIcon />
              </Button>
              <span className="w-9 text-center font-medium tabular-nums">{count[loaf.id] ?? 0}</span>
              <Button variant="outline" size="icon" aria-label={`One ${loaf.name} more`} onClick={() => change(loaf.id, 1)}>
                <PlusIcon />
              </Button>
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">Fetch it from 8:00. Pay at the counter.</p>
        <Button disabled={!pieces} onClick={() => setDone(true)}>
          {pieces ? `Keep them for ${money(sum)}` : "Choose something"}
        </Button>
      </div>
    </div>
  )
}
