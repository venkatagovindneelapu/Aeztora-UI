"use client"

import * as React from "react"
import { samplePhoto } from "@/lib/sample-photos"

import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import type { Path } from "./drill-nav"
import { money, orders, rules, shelves, type Product, type ShelfId } from "./data"

export function PageTitle({ title, note }: { title: string; note: string }) {
  return (
    <header className="mb-6">
      <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{note}</p>
    </header>
  )
}

export function ShelfPage({ shelf, products, onGo }: { shelf: ShelfId; products: Product[]; onGo: (path: Path) => void }) {
  const mine = products.filter((product) => product.shelf === shelf)
  return (
    <>
      <PageTitle title={shelves.find((item) => item.id === shelf)?.name ?? ""} note={`${mine.length} things, worth ${money(mine.reduce((sum, item) => sum + item.price * item.stock, 0))}`} />
      <ul className="grid gap-x-4 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
        {mine.map((product) => (
          <li key={product.id}>
            <button type="button" onClick={() => onGo({ page: "product", shelf, product: product.id })} className="group/card block w-full text-left text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
              <span className="block overflow-hidden rounded-lg ring-1 ring-foreground/10">
                <img src={samplePhoto(product.photo)} alt={product.alt} className="aspect-4/3 w-full object-cover transition-transform duration-250 group-hover/card:scale-103 motion-reduce:transform-none" />
              </span>
              <span className="mt-2.5 flex justify-between gap-3">
                <span className="truncate font-medium">{product.name}</span>
                <span className="tabular-nums">{money(product.price)}</span>
              </span>
              <span className="text-muted-foreground">{product.stock ? `${product.stock} left` : "Sold out"}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}

const sumOf = (items: [string, number][], products: Product[]) => items.reduce((sum, [id, count]) => sum + (products.find((item) => item.id === id)?.price ?? 0) * count, 0)

export function OrdersPage({ products, short }: { products: Product[]; short?: boolean }) {
  const [packed, setPacked] = React.useState<string[]>([])
  return (
    <ul className="divide-y border-y text-sm">
      {orders.slice(0, short ? 3 : undefined).map((order) => (
        <li key={order.id}>
          <label className="flex min-h-18 cursor-pointer items-center gap-4 py-3 has-data-checked:text-muted-foreground">
            <Checkbox checked={packed.includes(order.id)} onCheckedChange={(on) => setPacked(on ? [...packed, order.id] : packed.filter((id) => id !== order.id))} />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{order.who}, {order.town}</span>
              <span className="block truncate text-muted-foreground">
                {order.items.map(([id, count]) => `${count} x ${products.find((item) => item.id === id)?.name}`).join(", ")}
              </span>
            </span>
            <span className="flex -space-x-2 max-sm:hidden">
              {order.items.map(([id]) => (
                <img key={id} src={samplePhoto(products.find((item) => item.id === id)?.photo ?? "box")} alt="" className="size-10 rounded-md border-2 border-background object-cover" />
              ))}
            </span>
            <span className="w-14 text-right font-medium tabular-nums">{money(sumOf(order.items, products))}</span>
          </label>
        </li>
      ))}
    </ul>
  )
}

export function TodayPage({ products, onGo }: { products: Product[]; onGo: (path: Path) => void }) {
  const low = products.filter((product) => product.stock <= 5)
  return (
    <>
      <PageTitle title="Five parcels, then coffee" note="Tuesday, 8 December. The van comes at 14:00." />
      <OrdersPage products={products} short />
      <h2 className="mt-10 mb-3 font-medium">Order more of these</h2>
      <ul className="grid gap-3 sm:grid-cols-3">
        {low.map((product) => (
          <li key={product.id}>
            <button type="button" onClick={() => onGo({ page: "product", shelf: product.shelf, product: product.id })} className="flex w-full items-center gap-3 rounded-xl bg-card p-2 text-left text-sm shadow-raised ring-1 ring-foreground/10 outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50">
              <img src={samplePhoto(product.photo)} alt="" className="size-14 rounded-lg object-cover" />
              <span className="min-w-0">
                <span className="block truncate font-medium">{product.name}</span>
                <span className="text-warning">{product.stock ? `${product.stock} left` : "Sold out"}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}

export function RulesPage() {
  const [on, setOn] = React.useState(["low", "round"])
  return (
    <>
      <PageTitle title="Shop rules" note="They work by themselves. Turn off what you do not want." />
      <ul className="divide-y border-y text-sm">
        {rules.map((rule) => (
          <li key={rule.id}>
            <label className="flex min-h-18 items-center justify-between gap-4">
              <span>
                <span className="block font-medium">{rule.name}</span>
                <span className="text-muted-foreground">{rule.note}</span>
              </span>
              <Switch size="lg" checked={on.includes(rule.id)} onCheckedChange={(next) => setOn(next ? [...on, rule.id] : on.filter((id) => id !== rule.id))} />
            </label>
          </li>
        ))}
      </ul>
    </>
  )
}
