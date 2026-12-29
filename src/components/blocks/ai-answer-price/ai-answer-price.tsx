"use client"

import * as React from "react"

import { NumberTicker } from "@/components/ui/number-ticker"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"

import { models, priceOf, savings, sum, volumes, type ModelId, type PieceId, type SavingId } from "./data"
import { PriceTape } from "./price-tape"

const cents = { minimumFractionDigits: 2, maximumFractionDigits: 2 }
const euros = { style: "currency", currency: "EUR", maximumFractionDigits: 0 } as const

export function AiAnswerPrice() {
  const [model, setModel] = React.useState<ModelId>("heron")
  const [on, setOn] = React.useState<SavingId[]>(["warm"])
  const [picked, setPicked] = React.useState<PieceId>("files")
  const [volume, setVolume] = React.useState(5)

  const list = priceOf(model, on)
  const full = sum(priceOf(model, []))
  const now = sum(list)
  const answers = volumes[volume]

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <h2 className="font-heading text-lg font-semibold">One answer costs</h2>
          <p className="mt-2 flex items-baseline gap-3 font-heading font-semibold tracking-tighter">
            <NumberTicker value={now * 100} format={cents} className="text-[5.5rem] leading-none sm:text-[9rem] lg:text-[12rem]" />
            <span className="text-3xl tracking-tight sm:text-5xl">cents</span>
          </p>
        </div>
        <SegmentedControl aria-label="Model" size="lg" value={model} onValueChange={(value) => setModel(value as ModelId)} className="mb-3">
          {models.map((item) => (
            <SegmentedControlItem key={item.id} value={item.id}>
              {item.name}
              <span className="hidden font-normal text-muted-foreground sm:inline">{item.note}</span>
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>

      <div className="mt-8">
        <PriceTape list={list} full={full} picked={picked} onPick={setPicked} />
      </div>

      <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <h3 className="font-heading text-xl font-semibold tracking-tight">Pay for less</h3>
          <div className="mt-4 divide-y border-y">
            {savings.map((item) => {
              const with_ = sum(priceOf(model, on.includes(item.id) ? on : [...on, item.id]))
              const without = sum(priceOf(model, on.filter((id) => id !== item.id)))
              return (
                <label key={item.id} className="flex cursor-pointer items-center gap-4 py-3.5">
                  <Switch checked={on.includes(item.id)} onCheckedChange={(checked) => setOn(checked ? [...on, item.id] : on.filter((id) => id !== item.id))} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{item.name}</span>
                    <span className="block text-sm text-muted-foreground">{item.note}</span>
                  </span>
                  <span className="shrink-0 text-sm text-muted-foreground tabular-nums">−{((without - with_) * 100).toLocaleString("en-US", cents)} cents</span>
                </label>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-y-1">
          <h3 className="font-heading text-xl font-semibold tracking-tight">Your month</h3>
          <Slider
            aria-label="Answers a month"
            className="mt-7"
            min={0}
            max={volumes.length - 1}
            value={volume}
            onValueChange={(value) => setVolume(Number(value))}
            formatValue={(value) => `${volumes[value].toLocaleString("en-US")} answers`}
          />
          <p className="mt-3 text-sm text-muted-foreground tabular-nums">{answers.toLocaleString("en-US")} answers</p>
          <p className="mt-6 font-heading text-6xl font-semibold tracking-tighter sm:text-7xl">
            <NumberTicker value={now * answers} format={euros} />
          </p>
          <dl className="mt-auto divide-y border-y text-sm">
            <div className="flex justify-between py-3">
              <dt className="text-muted-foreground">Without savings</dt>
              <dd className="font-medium tabular-nums">{(full * answers).toLocaleString("en-US", euros)}</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-muted-foreground">You keep</dt>
              <dd className="font-medium text-success tabular-nums">{((full - now) * answers).toLocaleString("en-US", euros)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
