"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { NumberTicker } from "@/components/ui/number-ticker"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { lines, SEATS, TABLES } from "./list"
import { LongTable } from "./long-table"

const others = lines.filter((line) => line.paidBy).reduce((sum, line) => sum + line.plates, 0)

/** A donation you can picture: not an amount, but the carrots. */
export function CtaSupperList() {
  const [picked, setPicked] = React.useState(["carrots"])
  const [thanked, setThanked] = React.useState(false)
  const mine = lines.filter((line) => picked.includes(line.id))
  const plates = mine.reduce((sum, line) => sum + line.plates, 0)
  const price = mine.reduce((sum, line) => sum + line.price, 0)
  const open = TABLES * SEATS - others - plates

  return (
    <section aria-labelledby="supper-title" className="w-full bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <LongTable others={others} mine={plates} />

        <div className="mt-12 grid gap-x-16 gap-y-10 lg:mt-16 lg:grid-cols-[1fr_30rem]">
          <div className="flex flex-col">
            <h2 id="supper-title" className="max-w-xl font-heading text-4xl leading-none font-semibold tracking-[-0.04em] text-balance sm:text-6xl">
              84 people eat here on Thursday
            </h2>
            <p className="mt-5 max-w-md text-pretty text-muted-foreground sm:text-lg">
              Anyone can sit down and nobody pays. This is the shopping list for this week. Take a line, and we buy exactly that.
            </p>
            {/* Sample photo. Put one of your own kitchen in its place. */}
            <div className="relative mt-8 min-h-48 flex-1">
              <img src={samplePhoto("bread-board")} alt="A round wooden board on a kitchen table, with a knife, asparagus and salad around it" className="absolute inset-0 size-full rounded-lg object-cover" />
            </div>
            <div className="mt-8 flex flex-wrap items-end gap-x-12 gap-y-5">
              <p>
                <NumberTicker value={plates} className="font-heading text-6xl leading-none font-semibold tracking-tight text-warning" />
                <span className="mt-1 block text-sm text-muted-foreground">plates from you</span>
              </p>
              <p>
                <NumberTicker value={open} className="font-heading text-6xl leading-none font-semibold tracking-tight" />
                <span className="mt-1 block text-sm text-muted-foreground">still empty</span>
              </p>
            </div>
          </div>

          <form
            className="rounded-xl border bg-card shadow-raised"
            onSubmit={(event) => {
              event.preventDefault()
              setThanked(true)
            }}
          >
            <h3 className="flex justify-between border-b px-5 py-3.5 font-medium">
              <span>To buy by Wednesday</span>
              <span className="text-muted-foreground">St Agnes kitchen</span>
            </h3>
            <ul>
              {lines.map((line) => (
                <li key={line.id} className="border-b">
                  <label className={cn("grid grid-cols-[auto_1fr_auto] items-center gap-x-4 px-5 py-3", line.paidBy ? "text-muted-foreground" : "cursor-pointer hover:bg-muted/60")}>
                    <Checkbox
                      checked={line.paidBy ? true : picked.includes(line.id)}
                      disabled={Boolean(line.paidBy)}
                      onCheckedChange={(on) => {
                        setThanked(false)
                        setPicked((old) => (on ? [...old, line.id] : old.filter((id) => id !== line.id)))
                      }}
                    />
                    <span>
                      <span className={cn("font-medium", line.paidBy && "line-through")}>{line.name}</span>
                      <span className="block text-sm text-muted-foreground">{line.paidBy ? `Paid by ${line.paidBy}` : line.amount}</span>
                    </span>
                    <span className="font-medium tabular-nums">{`$${line.price}`}</span>
                  </label>
                </li>
              ))}
            </ul>
            <div className="p-5">
              <Button type="submit" size="lg" className="h-11 w-full text-base" disabled={!price || thanked}>
                {thanked ? <CheckIcon /> : null}
                {thanked ? "Thank you" : price ? `Pay $${price} for ${mine.length === 1 ? "this line" : `these ${mine.length} lines`}` : "Tick a line first"}
              </Button>
              <p aria-live="polite" className="mt-3 text-sm text-muted-foreground">
                {thanked ? `Come and eat with us. We keep one of your ${plates} plates for you, from half past six.` : "You get the till receipt by email. It is the real one."}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
