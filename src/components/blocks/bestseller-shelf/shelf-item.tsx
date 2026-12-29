"use client"

import { cn } from "@/lib/utils"
import { ArrowDownIcon, ArrowUpIcon, MinusIcon, PlusIcon, StarIcon } from "lucide-react"

import { samplePhoto } from "@/lib/sample-photos"
import { Button } from "@/components/ui/button"

import type { Ranked } from "./data"
import { Price } from "./price"

function Moved({ moved }: { moved: Ranked["moved"] }) {
  if (moved === "new") return <span className="font-medium text-brand">New in the list</span>
  if (moved === 0) return <span>Same place</span>
  const up = moved > 0
  const Icon = up ? ArrowUpIcon : ArrowDownIcon
  return (
    <span className="flex items-center gap-1">
      <Icon className={cn("size-3.5", up && "text-success")} aria-hidden />
      {up ? "Up" : "Down"} {Math.abs(moved)}
    </span>
  )
}

export function ShelfItem({ item, place, amount, onAmount }: { item: Ranked; place: number; amount: number; onAmount: (amount: number) => void }) {
  return (
    <article className="flex h-full flex-col">
      <a href="#product" className="group relative block rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        {/* The place in the list stands behind the picture and looks over its edge. */}
        <span aria-hidden className={cn("block h-20 pl-1 font-heading text-[7rem] leading-[0.95] font-semibold tracking-tighter tabular-nums select-none", place === 1 ? "text-brand" : "text-foreground/15")}>
          {place}
        </span>
        <span className="relative block overflow-hidden rounded-lg border bg-muted">
          <img src={samplePhoto(item.photo)} alt="" className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-104 motion-reduce:transition-none" />
        </span>
        <span className="mt-3 flex items-center justify-between text-xs text-muted-foreground tabular-nums">
          <Moved moved={item.moved} />
          <span className="flex items-center gap-1">
            <StarIcon className="size-3.5 fill-current text-foreground" aria-hidden />
            <span className="sr-only">Rated</span>
            {item.rating} ({item.reviews.toLocaleString("en-US")})
          </span>
        </span>
        <span className="mt-1 block text-sm font-medium group-hover:underline group-hover:underline-offset-4">
          <span className="sr-only">Number {place}: </span>
          {item.name}
        </span>
      </a>
      <div className="mt-auto flex h-11 items-end justify-between gap-2">
        <span className="flex items-baseline gap-2">
          <Price value={item.price} className={cn("text-2xl", item.was && "text-brand")} />
          {item.was ? <s className="text-xs text-muted-foreground tabular-nums">£{item.was}</s> : null}
        </span>
        {amount ? (
          <span className="flex h-8 items-center rounded-lg border border-foreground/40">
            <Button variant="ghost" size="icon" aria-label={`One ${item.name} less`} onClick={() => onAmount(amount - 1)} className="h-full border-0">
              <MinusIcon />
            </Button>
            <span className="min-w-5 text-center text-sm font-medium tabular-nums" aria-live="polite">
              <span className="sr-only">In the cart: </span>
              {amount}
            </span>
            <Button variant="ghost" size="icon" aria-label={`One ${item.name} more`} onClick={() => onAmount(amount + 1)} className="h-full border-0">
              <PlusIcon />
            </Button>
          </span>
        ) : (
          <Button size="icon" aria-label={`Add ${item.name} to the cart`} onClick={() => onAmount(1)}>
            <PlusIcon />
          </Button>
        )}
      </div>
    </article>
  )
}
