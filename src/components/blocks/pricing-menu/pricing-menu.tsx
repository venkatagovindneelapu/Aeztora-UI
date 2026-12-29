"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { NumberTicker } from "@/components/ui/number-ticker"
import { QuantityStepper } from "@/components/ui/quantity-stepper"
import { cn } from "@/lib/utils"

import { courses, evenings, ROOM, type Dish } from "./data"

const dollars = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value)
const dishes = courses.flatMap((course) => course.dishes)

function DishRow({ dish, checked, onCheckedChange, onLook }: { dish: Dish; checked: boolean; onCheckedChange: (checked: boolean) => void; onLook: () => void }) {
  return (
    <label onPointerEnter={onLook} onFocus={onLook} className="group flex min-h-14 cursor-pointer items-baseline gap-3 py-2">
      <Checkbox checked={checked} onCheckedChange={(value) => onCheckedChange(value === true)} className="translate-y-0.5" />
      <span className={cn("min-w-0 transition-colors", !checked && "text-muted-foreground group-hover:text-foreground")}>
        <span className="font-heading text-lg font-medium tracking-tight sm:text-xl">{dish.name}</span>
        <span className="block text-sm text-muted-foreground">{dish.note}</span>
      </span>
      <span aria-hidden className="min-w-4 flex-1 border-b border-dotted border-foreground/35" />
      <span className={cn("font-heading text-lg font-medium tabular-nums transition-colors sm:text-xl", !checked && "text-muted-foreground")}>{dish.price}</span>
    </label>
  )
}

/** Packages as a menu card. Ticked dishes make the price for one guest, the guests make the bill. */
export function PricingMenu() {
  const [picked, setPicked] = React.useState(evenings[1].dishes)
  const [guests, setGuests] = React.useState(10)
  const [look, setLook] = React.useState("garden")

  const each = dishes.filter(({ id }) => picked.includes(id)).reduce((sum, { price }) => sum + price, 0)
  const room = guests >= ROOM.freeFrom ? 0 : ROOM.price
  const total = each * guests + room
  const evening = evenings.find((item) => item.dishes.length === picked.length && item.dishes.every((id) => picked.includes(id)))

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="grid bg-card shadow-floating ring-1 ring-foreground/10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
        <div className="relative min-h-64 overflow-hidden lg:min-h-full">
          {dishes.map((dish) => (
            <img
              key={dish.id}
              src={dish.photo}
              alt={dish.id === look ? dish.alt : ""}
              aria-hidden={dish.id !== look}
              style={{ objectPosition: dish.focus }}
              className={cn("absolute inset-0 size-full object-cover transition-[opacity,scale] duration-500 ease-out motion-reduce:transition-none", dish.id === look ? "opacity-100" : "scale-105 opacity-0 motion-reduce:scale-100")}
            />
          ))}
        </div>

        <div className="px-5 py-10 sm:px-12 sm:py-14 lg:border-l">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Oak and Tide</p>
            <h2 className="mt-2 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">The long table</h2>
            <p className="mx-auto mt-3 max-w-sm text-pretty text-muted-foreground">One table for 4 to 30 people. Tick what you would like. Prices are for one guest, in dollars.</p>
            <div role="group" aria-label="Start from an evening" className="mt-6 flex justify-center divide-x border-y">
              {evenings.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={item === evening}
                  onClick={() => setPicked(item.dishes)}
                  className="flex-1 py-2.5 text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-foreground aria-pressed:font-medium aria-pressed:text-background"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          {courses.map((course) => (
            <fieldset key={course.name} className="mt-8">
              <legend className="mx-auto mb-1 px-4 text-sm font-medium text-muted-foreground">{course.name}</legend>
              {course.dishes.map((dish) => (
                <DishRow
                  key={dish.id}
                  dish={dish}
                  checked={picked.includes(dish.id)}
                  onLook={() => setLook(dish.id)}
                  onCheckedChange={(checked) => {
                    setLook(dish.id)
                    setPicked((all) => (checked ? [...all, dish.id] : all.filter((id) => id !== dish.id)))
                  }}
                />
              ))}
            </fieldset>
          ))}

          <div className="mt-8 border-t border-foreground pt-1">
            <div className="mt-px border-t border-foreground pt-5">
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
                <div>
                  <p className="mb-2 text-sm text-muted-foreground">Guests</p>
                  <QuantityStepper size="lg" label="Guests" value={guests} min={4} max={30} onValueChange={setGuests} maxNote="The table ends at 30" />
                </div>
                <div className="sm:text-right" aria-live="polite">
                  <p className="text-sm text-muted-foreground tabular-nums">{guests} × {dollars(each)}{room ? <>, and {dollars(room)} for the room</> : <>, the room is free</>}</p>
                  <NumberTicker value={total} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} className="font-heading text-5xl leading-none font-semibold tracking-tight" />
                </div>
              </div>
              <Button size="lg" disabled={!picked.length} nativeButton={!picked.length} render={picked.length ? <a href="#dates" /> : undefined} className="mt-6 h-11 w-full">Ask for a date</Button>
              <p className="mt-3 text-center text-sm text-muted-foreground">From 12 guests the room costs nothing. Service is included.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
