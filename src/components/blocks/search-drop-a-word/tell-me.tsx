"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

/** Asks for one mail when the exact thing comes in. This sample sends nothing. */
export function TellMe({ words }: { words: string[] }) {
  const id = React.useId()
  const [done, setDone] = React.useState<string | null>(null)
  const wish = words.join(" ")

  return (
    <div className="grid items-end gap-x-10 gap-y-5 border-t pt-6 sm:grid-cols-[1fr_minmax(0,24rem)]">
      <div>
        <p className="font-medium">Only the exact one will do?</p>
        <p className="mt-1 text-sm text-muted-foreground">We write once, on the day it comes in.</p>
      </div>
      <div aria-live="polite">
        {done === wish ? (
          <p className="flex min-h-9 items-center gap-2 text-sm">
            <CheckIcon className="size-4 shrink-0 text-success" />
            <span>
              Noted: <span className="font-medium">{wish}</span>
            </span>
          </p>
        ) : (
          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault()
              setDone(wish)
            }}
          >
            <label htmlFor={id} className="sr-only">
              Email address
            </label>
            <Input id={id} type="email" required autoComplete="email" placeholder="you@mail.example" className="h-9" />
            <Button type="submit" size="lg" variant="outline" disabled={!wish}>
              Tell me
            </Button>
          </form>
        )}
      </div>
    </div>
  )
}
