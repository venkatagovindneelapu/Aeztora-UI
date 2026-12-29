"use client"

import * as React from "react"
import { CheckIcon, TriangleAlertIcon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Slider, SliderLabel, SliderValue } from "@/components/ui/slider"
import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"
import { euros, lines, owed, people, start, torn, total } from "./data"
import { SmallBill } from "./small-bill"

export function DemoSplitBill() {
  const [had, setHad] = React.useState(start)
  const [active, setActive] = React.useState("Bram")
  const [tip, setTip] = React.useState(10)
  const open = lines.filter((line) => !had[line.id].length)
  const owes = owed(had, tip)
  const rest = open.reduce((sum, line) => sum + line.cents, 0)

  const press = (id: string) => setHad((now) => ({ ...now, [id]: now[id].includes(active) ? now[id].filter((name) => name !== active) : people.filter((name) => name === active || now[id].includes(name)) }))
  const bill = (name: string, className?: string) => <SmallBill key={name} name={name} had={had} owes={owes[name]} active={active === name} onPick={() => setActive(name)} className={className} />

  return (
    <section className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-4xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-6xl">Bram had no oysters. Bram pays no oysters.</h2>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-muted-foreground">Choose a person, then press what they had. A line can belong to several people.</p>
        </div>

        <div className="mt-12 grid grid-cols-2 items-start gap-x-4 gap-y-8 sm:mt-16 lg:grid-cols-[1fr_minmax(0,27rem)_1fr] lg:gap-x-10">
          <div className="grid gap-8 max-lg:order-2 max-lg:contents">
            {bill(people[0], "max-lg:order-2")}
            {bill(people[1], "max-lg:order-2")}
          </div>

          <div className="col-span-2 drop-shadow-lg lg:col-span-1">
            <div className="bg-foreground px-4 pt-9 pb-10 text-background sm:px-7" style={{ clipPath: torn }}>
              <div className="text-center font-mono text-xs uppercase">
                <p className="font-heading text-2xl font-semibold tracking-tight normal-case">Salt and Linden</p>
                <p className="mt-1.5 text-background/70">Table 7, 4 guests, 21:48</p>
              </div>
              <ul aria-label="The bill" className="mt-6 border-y border-dashed border-background/40 py-2">
                {lines.map((line) => {
                  const who = had[line.id]
                  const on = who.includes(active)
                  return (
                    <li key={line.id}>
                      <button
                        type="button"
                        aria-pressed={on}
                        aria-label={`${line.name}, ${euros(line.cents)} euros. ${who.length ? `Shared by ${who.join(", ")}` : "Nobody yet"}`}
                        onClick={() => press(line.id)}
                        className={cn("-mx-2 grid h-10 w-[calc(100%+1rem)] grid-cols-[1.25rem_1fr_auto_3.75rem] items-center gap-2 px-2 text-left font-mono text-[0.8125rem] outline-none transition-colors hover:bg-background/12 focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-inset", on && "bg-background/18")}
                      >
                        <span className="text-background/70">{line.count}</span>
                        <span className="truncate">{line.name}</span>
                        <span className="flex -space-x-1.5">
                          {who.map((name) => (
                            <Avatar key={name} size="xs" className="ring-1 ring-foreground">
                              <AvatarImage src={facePhoto(name)} alt="" />
                              <AvatarFallback>{name[0]}</AvatarFallback>
                            </Avatar>
                          ))}
                          {who.length ? null : <span aria-hidden className="size-5 rounded-full border border-dashed border-background/70" />}
                        </span>
                        <span className="text-right tabular-nums">{euros(line.cents)}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
              <dl className="mt-4 grid grid-cols-[1fr_auto] gap-y-1 font-mono text-sm tabular-nums">
                <dt className="text-background/70">Food and drinks</dt>
                <dd className="text-right">{euros(total)}</dd>
                <dt className="text-background/70">Tip, {tip}%</dt>
                <dd className="text-right">{euros((total * tip) / 100)}</dd>
                <dt className="mt-2 font-heading text-2xl font-semibold tracking-tight">Total</dt>
                <dd className="mt-2 text-right font-heading text-2xl font-semibold tracking-tight">€{euros(total * (1 + tip / 100))}</dd>
              </dl>
            </div>
          </div>

          <div className="grid gap-8 max-lg:contents">
            {bill(people[2], "max-lg:order-2")}
            {bill(people[3], "max-lg:order-2")}
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-3xl items-center gap-x-12 gap-y-6 border-t pt-6 sm:grid-cols-[1fr_1.4fr]">
          <Slider min={0} max={20} value={tip} onValueChange={(value) => setTip(value as number)} formatValue={(value) => `${value} percent`}>
            <SliderLabel>Tip in percent</SliderLabel>
            <SliderValue />
          </Slider>
          <p role="status" className="flex items-center gap-2 text-sm sm:justify-end">
            {open.length ? <TriangleAlertIcon className="size-4 shrink-0 text-warning" aria-hidden /> : <CheckIcon className="size-4 shrink-0 text-success" aria-hidden />}
            {open.length ? `€${euros(rest)} is nobody's yet. Who had the ${open[0].name.toLowerCase()}?` : "Every line has an owner. The four bills add up to the total."}
          </p>
        </div>
      </div>
    </section>
  )
}
