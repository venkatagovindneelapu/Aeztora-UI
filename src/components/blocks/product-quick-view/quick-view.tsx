"use client"

import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon, MinusIcon, PlusIcon, TruckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Pattern } from "@/components/ui/pattern"
import { Status } from "@/components/ui/status"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { ColorDots } from "./color-dots"
import { colors, firstOption, money, priceOf, stockOf, type Choice, type ColorId, type Product } from "./data"
import { Furniture } from "./furniture"

export type Added = Choice & { count: number }

/** The product in a dialog: look closer, choose, add. The picture, the price and the stock follow the choice. */
export function QuickView({
  product,
  color,
  open,
  onOpenChange,
  onColorChange,
  onStep,
  onAdd,
}: {
  product: Product
  color: ColorId
  open: boolean
  onOpenChange: (open: boolean) => void
  onColorChange: (color: ColorId) => void
  /** Goes to the product before or after this one. */
  onStep: (by: 1 | -1) => void
  onAdd: (item: Added) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 p-0 sm:max-w-4xl md:grid-cols-[1.05fr_1fr]">
        <div className="relative isolate flex min-h-60 items-center justify-center overflow-hidden bg-muted p-6 max-md:rounded-t-xl md:rounded-l-xl md:border-r">
          <Pattern variant="dots" size={18} fade="edges" className="-z-1" />
          <Furniture shape={product.id} color={color} className="h-auto w-full max-w-56 md:max-w-sm" />
          <div className="absolute bottom-3 left-3 flex gap-1">
            <Button variant="outline" size="icon" aria-label="Product before this one" className="bg-card" onClick={() => onStep(-1)}>
              <ChevronLeftIcon />
            </Button>
            <Button variant="outline" size="icon" aria-label="Next product" className="bg-card" onClick={() => onStep(1)}>
              <ChevronRightIcon />
            </Button>
          </div>
        </div>
        <Options key={product.id} product={product} color={color} onColorChange={onColorChange} onAdd={onAdd} />
      </DialogContent>
    </Dialog>
  )
}

function Options({
  product,
  color,
  onColorChange,
  onAdd,
}: {
  product: Product
  color: ColorId
  onColorChange: (color: ColorId) => void
  onAdd: (item: Added) => void
}) {
  const id = React.useId()
  const [picked, setPicked] = React.useState(() => firstOption(product, color))
  const [wanted, setWanted] = React.useState(1)

  // A color can be sold out in the picked size. Then the first size that is there takes over.
  const option = stockOf(product, { color, option: picked }) ? picked : firstOption(product, color)
  const stock = stockOf(product, { color, option })
  const count = Math.min(wanted, stock)
  const total = priceOf(product, option) * count

  return (
    <form
      className="flex flex-col p-5 md:p-6"
      onSubmit={(event) => {
        event.preventDefault()
        onAdd({ color, option, count })
      }}
    >
      <p className="font-mono text-[0.6875rem] tracking-[0.08em] text-muted-foreground uppercase">{product.kind}</p>
      <DialogTitle className="mt-1 pr-8 text-2xl leading-tight font-semibold tracking-tight">{product.name}</DialogTitle>
      <DialogDescription className="mt-2">{product.about}</DialogDescription>

      <div className="mt-5 grid gap-5 border-t pt-5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm">
            <span id={`${id}-color`} className="font-medium">
              Color
            </span>
            <span className="ml-2 text-muted-foreground">{colors[color].name}</span>
          </p>
          <ColorDots aria-labelledby={`${id}-color`} size="lg" ids={product.colors} value={color} onChange={onColorChange} />
        </div>
        <div>
          <p id={`${id}-option`} className="mb-2 text-sm font-medium">
            {product.option.label}
          </p>
          <ToggleGroup
            required
            variant="outline"
            spacing={2}
            aria-labelledby={`${id}-option`}
            value={[option]}
            onValueChange={([value]) => setPicked(value)}
            className="grid w-full auto-cols-fr grid-flow-col"
          >
            {product.option.choices.map((item) => {
              const gone = !stockOf(product, { color, option: item.id })
              return (
                <ToggleGroupItem
                  key={item.id}
                  value={item.id}
                  disabled={gone}
                  className="h-auto flex-col items-start gap-0 px-3 py-2 text-left aria-pressed:border-foreground aria-pressed:bg-card aria-pressed:ring-1 aria-pressed:ring-foreground"
                >
                  <span>{item.name}</span>
                  <span className="text-xs font-normal text-muted-foreground tabular-nums">{gone ? "Sold out" : item.size}</span>
                </ToggleGroupItem>
              )
            })}
          </ToggleGroup>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-3 divide-x border-y py-3 text-sm">
        {product.facts.map(([term, detail]) => (
          <div key={term} className="px-3 first:pl-0 last:pr-0">
            <dt className="text-xs text-muted-foreground">{term}</dt>
            <dd className="mt-0.5 font-medium tabular-nums">{detail}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-auto pt-5">
        <div className="flex items-end justify-between gap-4">
          <NumberTicker value={total} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} className="text-3xl font-semibold tracking-tight" />
          <Status size="sm" variant={stock > 5 ? "success" : "warning"} role="status" className="pb-1.5">
            {stock > 5 ? "In stock" : `Only ${stock} left`}
          </Status>
        </div>
        <div className="mt-3 flex gap-2">
          <div role="group" aria-label="How many" className="flex h-9 shrink-0 items-center rounded-lg border border-input shadow-control">
            <Button variant="ghost" size="icon" aria-label="One less" disabled={count <= 1} onClick={() => setWanted(count - 1)}>
              <MinusIcon />
            </Button>
            <span role="status" className="w-6 text-center text-sm font-medium tabular-nums">
              {count}
            </span>
            <Button variant="ghost" size="icon" aria-label="One more" disabled={count >= Math.min(stock, 9)} onClick={() => setWanted(count + 1)}>
              <PlusIcon />
            </Button>
          </div>
          <Button type="submit" size="lg" className="flex-1">
            Add to bag
          </Button>
        </div>
        <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          <TruckIcon className="size-3.5 shrink-0" />
          {money(39)} to your door, free over {money(500)}. Send it back within 60 days.
        </p>
      </div>
    </form>
  )
}
