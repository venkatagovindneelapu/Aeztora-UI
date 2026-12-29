"use client"

import * as React from "react"
import { SlidersHorizontalIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { Bag } from "./bag"
import { PRICE_MAX, products, sorts } from "./data"
import { ActiveFilters, FilterPanel } from "./filters"
import { ProductCell } from "./product-cell"
import { noFilters, useShop } from "./use-shop"

export function ProductGrid() {
  const shop = useShop()
  const { filters, shown } = shop
  const active =
    filters.kinds.length +
    filters.colors.length +
    Number(filters.price[0] > 0 || filters.price[1] < PRICE_MAX) +
    Number(filters.inStock)

  return (
    <div className="w-full bg-background text-foreground">
      <main className="mx-auto w-full max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:pt-10">
        <header className="mb-6 flex items-start justify-between gap-4 lg:mb-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Kitchen and table</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Glazed by hand in small batches. Everything goes in the dishwasher except the oak.
            </p>
          </div>
          <Bag shop={shop} />
        </header>

        <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-[13rem_1fr]">
          <aside aria-label="Filters" className="hidden lg:block">
            <div className="sticky top-6">
              <FilterPanel shop={shop} />
            </div>
          </aside>

          <section aria-label="Products" className="@container min-w-0">
            <div className="flex items-center gap-2 pb-3">
              <Sheet>
                <SheetTrigger render={<Button variant="outline" className="lg:hidden" />}>
                  <SlidersHorizontalIcon data-icon="inline-start" />
                  Filters
                  {active ? <Badge className="-mr-1 h-4.5 min-w-4.5 px-1 tabular-nums">{active}</Badge> : null}
                </SheetTrigger>
                <SheetContent variant="floating" side="left" className="data-[side=left]:w-[calc(100%-3rem)]">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <SheetBody>
                    <FilterPanel shop={shop} />
                  </SheetBody>
                  <SheetFooter>
                    <SheetClose render={<Button size="lg" className="w-full" />}>
                      {shown.length ? `Show ${shown.length} ${shown.length === 1 ? "product" : "products"}` : "Nothing matches"}
                    </SheetClose>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
              <p role="status" className="mr-auto text-sm text-muted-foreground tabular-nums max-sm:sr-only">
                {shown.length === products.length ? `${shown.length} products` : `${shown.length} of ${products.length} products`}
              </p>
              <Select items={sorts} value={shop.sort} onValueChange={(sort) => sort && shop.setSort(sort)}>
                <SelectTrigger aria-label="Sort" className="max-lg:ml-auto">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="end" alignItemWithTrigger={false}>
                  <SelectGroup>
                    {sorts.map((sort) => (
                      <SelectItem key={sort.value} value={sort.value}>
                        {sort.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <ActiveFilters shop={shop} />

            {shown.length ? (
              // One sheet, ruled into squares. The outer edge is the ring, so the last lines are clipped.
              <ul className="grid grid-cols-2 overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10 @xl:grid-cols-3 @4xl:grid-cols-4">
                {shown.map((product) => (
                  <ProductCell key={product.id} product={product} shop={shop} />
                ))}
              </ul>
            ) : (
              <div className="rounded-xl border border-dashed px-6 py-20 text-center text-sm">
                <p className="font-medium">Nothing matches all of that</p>
                <p className="mt-1 text-muted-foreground">Take off a filter, or start again.</p>
                <Button variant="outline" className="mt-4" onClick={() => shop.setFilters(noFilters)}>
                  Clear all filters
                </Button>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}
