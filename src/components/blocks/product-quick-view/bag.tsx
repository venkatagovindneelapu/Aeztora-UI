"use client"

import { ShoppingBagIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

import { colors, money, priceOf, productOf, type Shape } from "./data"
import { Furniture } from "./furniture"
import type { Added } from "./quick-view"

export type BagLine = Added & { id: Shape }
export const lineKey = (line: BagLine) => `${line.id}-${line.color}-${line.option}`

/** Counts what is in the bag. It opens by itself for a moment after something is added. */
export function Bag({
  lines,
  open,
  onOpenChange,
  onRemove,
}: {
  lines: BagLine[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onRemove: (line: BagLine) => void
}) {
  const count = lines.reduce((sum, line) => sum + line.count, 0)
  const total = lines.reduce((sum, line) => sum + priceOf(productOf(line.id), line.option) * line.count, 0)

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger render={<Button size="lg" variant="outline" className="gap-2 px-3 max-sm:px-2" />}>
        <ShoppingBagIcon data-icon="inline-start" />
        <span className="max-sm:sr-only">Bag</span>
        <span className="-mr-0.5 flex h-5 min-w-5 items-center justify-center rounded-sm bg-primary px-1.5 text-xs font-medium text-primary-foreground">
          <NumberTicker value={count} />
        </span>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 max-w-[calc(100vw-2rem)] gap-0 p-0">
        <PopoverTitle className="border-b px-4 py-3">{count ? "In your bag" : "Your bag is empty"}</PopoverTitle>
        {count ? (
          <>
            <ul className="max-h-72 divide-y overflow-y-auto px-4">
              {lines.map((line) => {
                const product = productOf(line.id)
                const option = product.option.choices.find((item) => item.id === line.option)
                return (
                  <li key={lineKey(line)} className="flex items-center gap-3 py-3 text-sm">
                    <span className="flex size-13 shrink-0 items-center justify-center rounded-lg bg-muted ring-1 ring-foreground/5">
                      <Furniture shape={line.id} color={line.color} className="size-11" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{product.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {colors[line.color].name}, {option?.name.toLowerCase()} {option?.size}
                      </span>
                      <span className="block text-xs tabular-nums">
                        {line.count} × {money(priceOf(product, line.option))}
                      </span>
                    </span>
                    <Button variant="ghost" size="icon-sm" aria-label={`Remove ${product.name}`} onClick={() => onRemove(line)}>
                      <XIcon />
                    </Button>
                  </li>
                )
              })}
            </ul>
            <p className="flex justify-between border-t bg-muted/50 px-4 py-3 text-sm font-medium tabular-nums">
              Total <span>{money(total)}</span>
            </p>
          </>
        ) : (
          <p className="px-4 py-4 text-sm text-muted-foreground">Open a piece and add it. It will wait here.</p>
        )}
      </PopoverContent>
    </Popover>
  )
}
