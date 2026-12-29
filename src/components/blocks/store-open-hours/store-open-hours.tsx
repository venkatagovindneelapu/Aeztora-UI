"use client"

import * as React from "react"
import { motion } from "motion/react"

import { Slider } from "@/components/ui/slider"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"

import { clock, dayNames, days, FROM, products, shops, stateAt, TO } from "./data"
import { ShopRow } from "./shop-row"

const words = ["Nobody is", "One shop is", "Two shops are", "Three shops are", "Four shops are", "All five are"]

export function StoreOpenHours() {
  const calm = useReducedMotion()
  const [day, setDay] = React.useState(3)
  const [minute, setMinute] = React.useState(18 * 60 + 45)
  const [product, setProduct] = React.useState("stool")
  const [open, setOpen] = React.useState<string | null>(null)

  const item = products.find((entry) => entry.id === product)!
  const count = shops.filter((shop) => stateAt(shop, day, minute).open && shop.stock[product] > 0).length
  const part = (minute - FROM) / (TO - FROM)

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
        <div>
          <p className="text-muted-foreground tabular-nums">
            {dayNames[day]} at {clock(minute)}
          </p>
          <h2 className="mt-1 font-heading text-3xl font-semibold tracking-tight sm:text-5xl" aria-live="polite">
            {words[count]} open for you
          </h2>
        </div>
        <div role="radiogroup" aria-label="What are you looking for?" className="flex gap-2">
          {products.map((entry) => (
            <label key={entry.id} className="flex cursor-pointer flex-col gap-1.5 text-xs text-muted-foreground has-checked:text-foreground sm:text-sm">
              <input type="radio" name="store-product" className="peer sr-only" checked={product === entry.id} onChange={() => setProduct(entry.id)} />
              <img src={samplePhoto(entry.photo)} alt="" className="h-16 w-22 rounded-lg object-cover opacity-55 ring-1 ring-foreground/10 transition-opacity peer-checked:opacity-100 peer-checked:ring-2 peer-checked:ring-brand peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50 sm:w-26" />
              {entry.name}
            </label>
          ))}
        </div>
      </div>

      <ToggleGroup aria-label="Day" variant="tray" required className="mt-9" value={[String(day)]} onValueChange={(value) => setDay(Number(value[0]))}>
        {days.map((name, index) => (
          <ToggleGroupItem key={name} value={String(index)} aria-label={dayNames[index]} className="px-2.5 sm:px-4">
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <div className="relative mt-12">
        <Slider
          aria-label="Time of day"
          min={FROM}
          max={TO}
          step={15}
          value={minute}
          onValueChange={(value) => setMinute(value as number)}
          formatValue={clock}
          valueLabel="always"
        />
        <div aria-hidden className="mx-2 mt-2 mb-4 flex justify-between text-xs text-muted-foreground tabular-nums">
          {[6, 9, 12, 15, 18, 21, 24].map((hour) => (
            <span key={hour} className="flex w-0 justify-center">{hour}</span>
          ))}
        </div>
        {/* The line of the chosen minute, through every shop. */}
        <div aria-hidden className="pointer-events-none absolute -right-0.5 -left-0.5 top-4 bottom-0 overflow-x-clip px-2.5">
          <motion.div initial={false} animate={{ x: `${part * 100}%` }} transition={calm ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }} className="h-full">
            <span className="block h-full w-px -translate-x-1/2 bg-brand" />
          </motion.div>
        </div>
        <ul className="relative border-b">
          {shops.map((shop) => (
            <ShopRow key={shop.id} shop={shop} day={day} minute={minute} item={item} open={open === shop.id} onOpen={() => setOpen(open === shop.id ? null : shop.id)} />
          ))}
        </ul>
      </div>
    </section>
  )
}
