"use client"

import { samplePhoto } from "@/lib/sample-photos"

import { Badge } from "@/components/ui/badge"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { QuantityStepper } from "@/components/ui/quantity-stepper"
import { Switch } from "@/components/ui/switch"
import { money, orders, type Product } from "./data"

export function ProductPage({ product, onChange }: { product: Product; onChange: (part: Partial<Product>) => void }) {
  const waiting = orders.flatMap((order) => order.items.filter(([id]) => id === product.id).map(([, count]) => ({ ...order, count })))
  const promised = waiting.reduce((sum, order) => sum + order.count, 0)

  return (
    <>
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10">
      <div className="relative overflow-hidden rounded-xl ring-1 ring-foreground/10">
        <img src={samplePhoto(product.photo)} alt={product.alt} className="aspect-4/3 size-full object-cover lg:aspect-square" />
        <Badge variant={product.stock ? (product.stock <= 5 ? "warning" : "secondary") : "destructive"} className="absolute top-3 left-3 bg-background!">
          {product.stock ? (product.stock <= 5 ? "Almost gone" : "In stock") : "Sold out"}
        </Badge>
      </div>
      <div>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{product.name}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{product.sold} sold in the last 30 days</p>
        <div className="mt-6 divide-y border-y text-sm">
          <div className="flex min-h-16 items-center justify-between gap-4">
            <label htmlFor="drill-in-price" className="font-medium">Price</label>
            <InputGroup className="w-32">
              <InputGroupAddon>$</InputGroupAddon>
              <InputGroupInput
                id="drill-in-price"
                inputMode="numeric"
                value={product.price}
                onChange={(event) => onChange({ price: Number(event.target.value.replace(/\D/g, "").slice(0, 5)) })}
                className="text-right tabular-nums"
              />
            </InputGroup>
          </div>
          <div className="flex min-h-16 items-center justify-between gap-4">
            <span className="font-medium">On the shelf</span>
            <QuantityStepper label={`Stock of ${product.name}`} min={0} max={500} value={product.stock} onValueChange={(stock) => onChange({ stock })} />
          </div>
          <label className="flex min-h-16 items-center justify-between gap-4">
            <span>
              <span className="block font-medium">For sale</span>
              <span className="text-muted-foreground">{product.onSale ? "People can order it" : "Only you can see it"}</span>
            </span>
            <Switch size="lg" checked={product.onSale} onCheckedChange={(onSale) => onChange({ onSale })} />
          </label>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-px border bg-border text-sm">
          {[
            ["Worth on the shelf", money(product.price * product.stock)],
            ["Lasts at this pace", product.stock ? `${Math.round((product.stock / product.sold) * 30)} days` : "Sold out"],
          ].map(([name, amount]) => (
            <div key={name} className="bg-background p-4">
              <dt className="text-muted-foreground">{name}</dt>
              <dd className="mt-1 font-heading text-2xl font-semibold tracking-tight tabular-nums">{amount}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
    <section className="mt-10 text-sm">
      <h2 className="flex items-baseline justify-between gap-4 text-lg font-semibold tracking-tight">
        Waiting to be packed
        <span className="text-sm font-normal tracking-normal text-muted-foreground">{promised ? `${Math.max(0, product.stock - promised)} left after these` : ""}</span>
      </h2>
      <ul className="mt-3 divide-y border-y">
        {waiting.map((order) => (
          <li key={order.id} className="flex h-12 items-center gap-4">
            <span className="w-12 text-muted-foreground tabular-nums">{order.id}</span>
            <span className="min-w-0 flex-1 truncate font-medium">{order.who}, {order.town}</span>
            <span className="tabular-nums">{order.count} x {money(product.price)}</span>
          </li>
        ))}
        {waiting.length ? null : <li className="flex h-12 items-center text-muted-foreground">No open order has this in it.</li>}
      </ul>
    </section>
    </>
  )
}
