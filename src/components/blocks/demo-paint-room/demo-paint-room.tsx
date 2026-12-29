"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { NumberTicker } from "@/components/ui/number-ticker"
import { QuantityStepper } from "@/components/ui/quantity-stepper"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"

import { paintFor, paints, write, type Room } from "./data"
import { PaintTins } from "./paint-tins"
import { RoomDrawing } from "./room-drawing"

const sides = [
  { key: "width", name: "Length", min: 2, max: 6 },
  { key: "depth", name: "Width", min: 2, max: 6 },
  { key: "height", name: "Height", min: 2.2, max: 3.6 },
] as const

const euros = { style: "currency", currency: "EUR", maximumFractionDigits: 0 } as const

export function DemoPaintRoom() {
  const [room, setRoom] = React.useState<Room>({ width: 5.2, depth: 4.2, height: 2.7, doors: 1, windows: 2, coats: 2 })
  const [paintId, setPaintId] = React.useState("kelp")
  const paint = paints.find((item) => item.id === paintId) ?? paints[0]
  const need = paintFor(room)
  const price = need.tins.reduce((sum, tin) => sum + tin.price, 0)
  const bought = need.tins.reduce((sum, tin) => sum + tin.litres, 0)
  const set = (part: Partial<Room>) => setRoom((now) => ({ ...now, ...part }))

  return (
    <section
      aria-labelledby="demo-paint-room-title"
      className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div>
          <h2
            id="demo-paint-room-title"
            className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
          >
            Make it your room, then buy the right tins
          </h2>
          <div className="mx-auto mt-2 max-w-2xl">
            <RoomDrawing room={room} wall={paint.wall} />
          </div>
          <div role="radiogroup" aria-label="Colour" className="flex flex-wrap gap-2">
            {paints.map((item) => (
              <label
                key={item.id}
                className="flex h-9 cursor-pointer items-center gap-2 border pr-3 pl-1.5 text-sm transition-colors has-checked:border-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring/50 hover:bg-muted"
              >
                <input
                  type="radio"
                  name="demo-paint-room-colour"
                  value={item.id}
                  checked={item.id === paintId}
                  onChange={() => setPaintId(item.id)}
                  className="sr-only"
                />
                <span aria-hidden className={cn("size-6", item.chip)} />
                {item.name}
              </label>
            ))}
          </div>
        </div>

        <div className="border bg-card text-card-foreground shadow-raised">
          <div className="grid gap-6 p-5 sm:p-7">
            {sides.map((side) => (
              <div key={side.key}>
                <p className="mb-3 flex justify-between text-sm">
                  <span className="font-medium">{side.name}</span>
                  <span className="tabular-nums">{write(room[side.key])} m</span>
                </p>
                <Slider
                  aria-label={side.name}
                  min={side.min}
                  max={side.max}
                  step={0.1}
                  value={room[side.key]}
                  onValueChange={(value) => set({ [side.key]: Math.round(Number(value) * 10) / 10 })}
                  formatValue={(value) => `${write(value)} metres`}
                />
              </div>
            ))}
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-sm font-medium">Doors</p>
                <QuantityStepper label="Doors" min={0} max={2} value={room.doors} onValueChange={(doors) => set({ doors })} />
              </div>
              <div>
                <p className="mb-2 text-sm font-medium">Windows</p>
                <QuantityStepper label="Windows" min={0} max={4} value={room.windows} onValueChange={(windows) => set({ windows })} />
              </div>
              <div>
                <p className="mb-2 text-sm font-medium">Coats</p>
                <SegmentedControl aria-label="Coats" value={`${room.coats}`} onValueChange={(value) => set({ coats: Number(value) })}>
                  <SegmentedControlItem value="1">One</SegmentedControlItem>
                  <SegmentedControlItem value="2">Two</SegmentedControlItem>
                </SegmentedControl>
              </div>
            </div>
          </div>
          <div className="border-t p-5 sm:p-7">
            <div className="flex items-end justify-between gap-4">
              <p>
                <NumberTicker
                  value={Math.round(need.litres * 10) / 10}
                  format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
                  className="text-6xl leading-none font-semibold tracking-[-0.05em]"
                />
                <span className="ml-2 text-muted-foreground">litres</span>
              </p>
              <p className="pb-1 text-right text-sm text-muted-foreground tabular-nums">{write(need.area)} m² of wall</p>
            </div>
            <div className="mt-8">
              <PaintTins tins={need.tins} chip={paint.chip} />
            </div>
            <div aria-live="polite" className="mt-4 flex items-baseline justify-between gap-4">
              <p className="text-sm text-pretty text-muted-foreground">
                {write(bought)} litres in all. {write(bought - need.litres)} left for the scratches.
              </p>
              <NumberTicker value={price} format={euros} className="text-2xl font-semibold tracking-tight" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
