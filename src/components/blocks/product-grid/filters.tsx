"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { RangeFilter, toBuckets } from "@/components/ui/range-filter"
import { Switch } from "@/components/ui/switch"
import { Toggle } from "@/components/ui/toggle"

import { colorOf, colors, kinds, money, PRICE_MAX } from "./data"
import { noFilters, type Filters, type Shop } from "./use-shop"

const toggled = (list: string[], id: string) =>
  list.includes(id) ? list.filter((item) => item !== id) : [...list, id]

/** Used in the column beside the products and in the sheet on a phone. */
export function FilterPanel({ shop }: { shop: Shop }) {
  const { filters, setFilters, countFor } = shop
  const stockId = React.useId()

  return (
    <div className="grid gap-6 text-sm">
      <fieldset>
        <legend className="mb-1.5 font-medium">Kind</legend>
        {kinds.map((kind) => {
          const count = countFor("kinds", (product) => product.kind === kind.id)
          return (
            <label key={kind.id} className="-mx-2 flex h-8 items-center gap-2.5 rounded-md px-2 hover:bg-muted">
              <Checkbox
                checked={filters.kinds.includes(kind.id)}
                onCheckedChange={() => setFilters({ ...filters, kinds: toggled(filters.kinds, kind.id) })}
              />
              <span className="flex-1">{kind.name}</span>
              <span className="text-xs text-muted-foreground tabular-nums">{count}</span>
            </label>
          )
        })}
      </fieldset>

      <fieldset>
        <legend className="mb-2 font-medium">Color</legend>
        <div className="-ml-1.5 grid grid-cols-2 gap-0.5">
          {colors.map((color) => (
            <Toggle
              key={color.id}
              size="sm"
              pressed={filters.colors.includes(color.id)}
              onPressedChange={() => setFilters({ ...filters, colors: toggled(filters.colors, color.id) })}
              disabled={
                !filters.colors.includes(color.id) &&
                !countFor("colors", (product) => product.colors.includes(color.id))
              }
              className="justify-start gap-2 px-1.5 font-normal text-foreground"
            >
              <span aria-hidden style={{ backgroundColor: color.value }} className="size-4 rounded-full ring-1 ring-foreground/15" />
              {color.name}
            </Toggle>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 font-medium">Price</legend>
        <RangeFilter
          buckets={toBuckets(shop.priceList, { min: 0, max: PRICE_MAX, bars: 16 })}
          max={PRICE_MAX}
          step={5}
          value={filters.price}
          onValueChange={(price) => setFilters({ ...filters, price })}
          formatValue={money}
        />
      </fieldset>

      <div className="flex items-center justify-between gap-3 border-t pt-4">
        <label htmlFor={stockId} className="font-medium">
          In stock only
        </label>
        <Switch
          id={stockId}
          checked={filters.inStock}
          onCheckedChange={(inStock) => setFilters({ ...filters, inStock })}
        />
      </div>
    </div>
  )
}

/** One chip for each filter in use. A click takes it off. */
export function ActiveFilters({ shop }: { shop: Shop }) {
  const { filters, setFilters } = shop
  const [low, high] = filters.price
  const chips: { id: string; name: string; without: Partial<Filters> }[] = [
    ...kinds
      .filter((kind) => filters.kinds.includes(kind.id))
      .map((kind) => ({ ...kind, without: { kinds: toggled(filters.kinds, kind.id) } })),
    ...filters.colors.map((id) => ({
      id,
      name: colorOf(id).name,
      without: { colors: toggled(filters.colors, id) },
    })),
    ...(low > 0 || high < PRICE_MAX
      ? [{ id: "price", name: `${money(low)} to ${money(high)}`, without: { price: noFilters.price } }]
      : []),
    ...(filters.inStock ? [{ id: "stock", name: "In stock", without: { inStock: false } }] : []),
  ]
  if (!chips.length) return null

  return (
    <div className="flex flex-wrap items-center gap-1.5 pb-3">
      {chips.map((chip) => (
        <Button
          key={chip.id}
          variant="secondary"
          size="xs"
          aria-label={`Remove ${chip.name}`}
          onClick={() => setFilters({ ...filters, ...chip.without })}
          className="tabular-nums"
        >
          {chip.name}
          <XIcon data-icon="inline-end" className="text-muted-foreground" />
        </Button>
      ))}
      <Button variant="ghost" size="xs" onClick={() => setFilters(noFilters)} className="text-muted-foreground">
        Clear all
      </Button>
    </div>
  )
}
