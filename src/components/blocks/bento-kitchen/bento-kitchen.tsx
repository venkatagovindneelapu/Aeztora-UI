"use client"

import * as React from "react"
import { CheckIcon, MinusIcon, PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"
import { CookingPlan } from "./cooking-plan"
import { amount, clock, items, plan } from "./data"

const box = "rounded-xl border bg-card p-5 shadow-raised sm:p-6"

export function BentoKitchen() {
  const [guests, setGuests] = React.useState(6)
  const [dinner, setDinner] = React.useState(19 * 60 + 30)
  const [have, setHave] = React.useState(items.filter((item) => item.home).map((item) => item.name))
  const [cups, setCups] = React.useState(1.5)
  const tasks = plan(guests)
  const start = dinner - Math.max(...tasks.map((task) => task.start))
  const hands = tasks.filter((task) => task.hands).reduce((sum, task) => sum + task.length, 0)
  const missing = items.filter((item) => !have.includes(item.name))

  return (
    <section className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-3 md:grid-cols-2 lg:grid-cols-3">
          <div className="grid gap-3">
            <h2 className="pb-6 font-heading text-4xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-5xl lg:pb-10">Say who comes and when. We count back.</h2>
            <article className={box}>
              <h3 className="text-sm text-muted-foreground">People at the table</h3>
              <div className="mt-1 flex items-center justify-between">
                <NumberTicker value={guests} className="font-heading text-8xl leading-none font-semibold tracking-tighter" />
                <div className="flex gap-1.5">
                  <Button size="icon-lg" variant="outline" aria-label="One person less" disabled={guests < 2} onClick={() => setGuests(guests - 1)}><MinusIcon /></Button>
                  <Button size="icon-lg" variant="outline" aria-label="One person more" disabled={guests > 9} onClick={() => setGuests(guests + 1)}><PlusIcon /></Button>
                </div>
              </div>
              <div aria-hidden className="mt-5 grid grid-cols-10 gap-1.5">
                {Array.from({ length: 10 }, (_, i) => (
                  <span key={i} className={cn("aspect-square overflow-hidden rounded-full transition-[scale,opacity] duration-300 motion-reduce:transition-none", i < guests ? "scale-100" : "scale-75 opacity-20 grayscale")}>
                    {/* Sample photo. Put your own in its place. */}
                    <img src={samplePhoto("plate")} alt="" className="size-full max-w-none scale-[1.2] object-cover object-left" />
                  </span>
                ))}
              </div>
            </article>
          </div>

          <div className="grid gap-3">
            <figure className="relative h-64 overflow-hidden rounded-xl sm:h-80">
              <img src={samplePhoto("still-2")} alt="Two lemons on a pale wooden plate" className="absolute inset-0 size-full object-cover" />
              <figcaption className="dark absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-background/75 px-5 py-3 text-sm text-foreground"><span className="font-medium">Lemon chicken, beans, flatbread</span><span className="shrink-0 tabular-nums">{hands} min of work</span></figcaption>
            </figure>
            <article className="rounded-xl bg-primary p-5 text-primary-foreground shadow-raised sm:p-6">
              <div className="flex items-end justify-between gap-4">
                <p><span className="block text-sm opacity-80">Dinner</span><span className="font-heading text-5xl leading-none font-semibold tracking-tight tabular-nums">{clock(dinner)}</span></p>
                <p className="text-right"><span className="block text-sm opacity-80">Start at</span><span aria-live="polite" className="font-heading text-2xl leading-tight font-semibold tracking-tight tabular-nums">{clock(start)}</span></p>
              </div>
              <div role="group" aria-label="Dinner time" className="mt-5 grid grid-cols-4 gap-1">
                {[1080, 1140, 1170, 1230].map((time) => <button key={time} type="button" aria-pressed={dinner === time} onClick={() => setDinner(time)} className="h-9 border border-primary-foreground/30 text-sm font-medium tabular-nums outline-none transition-colors hover:bg-primary-foreground/12 focus-visible:ring-3 focus-visible:ring-ring aria-pressed:bg-primary-foreground aria-pressed:text-primary">{clock(time)}</button>)}
              </div>
            </article>
          </div>

          <div className="grid items-start gap-3 md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:grid-cols-1">
            <article className={box}>
              <div className="flex items-baseline justify-between"><h3 className="font-heading text-xl font-semibold tracking-tight">To buy</h3><p aria-live="polite" className="text-sm text-muted-foreground">{missing.length ? `${missing.length} of ${items.length}` : "All here"}</p></div>
              <ul className="mt-3 divide-y border-y">
                {items.map((item) => {
                  const here = have.includes(item.name)
                  return (
                    <li key={item.name}>
                      <button type="button" aria-pressed={here} onClick={() => setHave(here ? have.filter((name) => name !== item.name) : [...have, item.name])} className="flex h-11 w-full items-center gap-3 text-left text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                        <span aria-hidden className={cn("grid size-4.5 shrink-0 place-items-center rounded-sm border transition-colors", here ? "border-foreground bg-foreground text-background" : "border-foreground/40")}>{here && <CheckIcon className="size-3" strokeWidth={3} />}</span>
                        <span className={cn("min-w-0 truncate", here && "text-muted-foreground line-through")}>{item.name}</span>
                        <span className="text-xs text-muted-foreground">{here ? "at home" : item.shelf}</span>
                        <span className={cn("ml-auto shrink-0 font-medium tabular-nums", here && "text-muted-foreground")}>{amount(item, guests)}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </article>
            <article className={box}>
              <h3 className="text-sm text-muted-foreground">Cups of flour, on a scale</h3>
              <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                <div className="flex items-center gap-2">
                  <Button size="icon-sm" variant="outline" aria-label="Half a cup less" disabled={cups <= 0.5} onClick={() => setCups(cups - 0.5)}><MinusIcon /></Button>
                  <span className="w-10 text-center font-heading text-2xl font-semibold tabular-nums">{cups}</span>
                  <Button size="icon-sm" variant="outline" aria-label="Half a cup more" disabled={cups >= 9} onClick={() => setCups(cups + 0.5)}><PlusIcon /></Button>
                </div>
                <span aria-hidden className="text-muted-foreground">=</span>
                <p className="text-right font-heading text-2xl font-semibold tracking-tight"><NumberTicker value={cups * 125} format={{ maximumFractionDigits: 0 }} duration={0.35} /> g</p>
              </div>
            </article>
          </div>
        </div>
        <div className="mt-3"><CookingPlan tasks={tasks} dinner={dinner} /></div>
      </div>
    </section>
  )
}
