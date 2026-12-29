"use client"

import * as React from "react"

import { PRICE_MAX, products, type Product } from "./data"

export type Filters = {
  kinds: string[]
  colors: string[]
  price: [number, number]
  inStock: boolean
}

export type Line = { product: Product; color: string; size: number; count: number }

export const noFilters: Filters = { kinds: [], colors: [], price: [0, PRICE_MAX], inStock: false }

/** `skip` leaves one filter out, to count what each of its choices would give. */
function matches(product: Product, filters: Filters, skip?: keyof Filters) {
  const [low, high] = filters.price
  return (
    (skip === "kinds" || !filters.kinds.length || filters.kinds.includes(product.kind)) &&
    (skip === "colors" || !filters.colors.length || product.colors.some((id) => filters.colors.includes(id))) &&
    (skip === "price" || product.sizes.some(({ price }) => price >= low && price <= high)) &&
    (skip === "inStock" || !filters.inStock || product.stock > 0)
  )
}

const compare: Record<string, (a: Product, b: Product) => number> = {
  featured: () => 0,
  new: (a, b) => a.age - b.age,
  low: (a, b) => a.sizes[0].price - b.sizes[0].price,
  high: (a, b) => b.sizes[0].price - a.sizes[0].price,
}

export function useShop() {
  const [filters, setFilters] = React.useState(noFilters)
  const [sort, setSort] = React.useState("featured")
  const [lines, setLines] = React.useState<Line[]>([])

  const same = (a: Omit<Line, "count">, b: Omit<Line, "count">) =>
    a.product === b.product && a.color === b.color && a.size === b.size

  return {
    filters,
    setFilters,
    sort,
    setSort,
    lines,
    shown: products.filter((product) => matches(product, filters)).sort(compare[sort]),
    /** How many products a choice would show, with the other filters left as they are. */
    countFor: (skip: keyof Filters, test: (product: Product) => boolean) =>
      products.filter((product) => matches(product, filters, skip) && test(product)).length,
    priceList: products.filter((product) => matches(product, filters, "price")).map(({ sizes }) => sizes[0].price),
    add: (item: Omit<Line, "count">) =>
      setLines((current) =>
        current.some((line) => same(line, item))
          ? current.map((line) => (same(line, item) ? { ...line, count: line.count + 1 } : line))
          : [...current, { ...item, count: 1 }]
      ),
    setCount: (item: Line, count: number) =>
      setLines((current) =>
        count > 0
          ? current.map((line) => (same(line, item) ? { ...line, count } : line))
          : current.filter((line) => !same(line, item))
      ),
  }
}

export type Shop = ReturnType<typeof useShop>
