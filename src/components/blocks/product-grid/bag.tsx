"use client"

import { MinusIcon, PlusIcon, ShoppingBagIcon, Trash2Icon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

import { colorOf, money } from "./data"
import { ProductPicture } from "./pictures"
import type { Shop } from "./use-shop"

export function Bag({ shop }: { shop: Shop }) {
  const { lines, setCount } = shop
  const items = lines.reduce((sum, line) => sum + line.count, 0)
  const total = lines.reduce((sum, line) => sum + line.count * line.product.sizes[line.size].price, 0)

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" aria-label={`Bag, ${items} ${items === 1 ? "item" : "items"}`} />}>
        <ShoppingBagIcon data-icon="inline-start" />
        Bag
        {items ? <Badge className="-mr-1 h-4.5 min-w-4.5 px-1 tabular-nums">{items}</Badge> : null}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-84 max-w-[calc(100vw-2rem)] gap-0 p-0">
        <PopoverTitle className="px-4 pt-3 pb-1">Your bag</PopoverTitle>
        {lines.length ? (
          <>
            <ul className="max-h-80 divide-y overflow-y-auto px-4">
              {lines.map((line) => {
                const size = line.product.sizes[line.size]
                const name = `${line.product.name}, ${colorOf(line.color).name.toLowerCase()}`
                return (
                  <li key={`${name} ${size.name}`} className="flex items-center gap-3 py-3 text-sm">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <ProductPicture id={line.product.id} className="w-9" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{line.product.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {[colorOf(line.color).name, size.name].filter(Boolean).join(", ")}
                      </p>
                    </div>
                    <div className="flex items-center">
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        aria-label={line.count > 1 ? `One less ${name}` : `Remove ${name}`}
                        onClick={() => setCount(line, line.count - 1)}
                      >
                        {line.count > 1 ? <MinusIcon /> : <Trash2Icon />}
                      </Button>
                      <span className="w-5 text-center tabular-nums">{line.count}</span>
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        aria-label={`One more ${name}`}
                        disabled={line.count >= line.product.stock}
                        onClick={() => setCount(line, line.count + 1)}
                      >
                        <PlusIcon />
                      </Button>
                    </div>
                    <span className="w-9 text-right tabular-nums">{money(size.price * line.count)}</span>
                  </li>
                )
              })}
            </ul>
            <div className="flex items-center justify-between gap-4 border-t bg-muted/50 p-3 pl-4 text-sm">
              <p className="text-muted-foreground">
                Total <span className="ml-1 font-medium text-foreground tabular-nums">{money(total)}</span>
              </p>
              <Button>Check out</Button>
            </div>
          </>
        ) : (
          <p className="px-4 pb-4 text-sm text-muted-foreground">
            Nothing here yet. Press the plus on a product to add it.
          </p>
        )}
      </PopoverContent>
    </Popover>
  )
}
