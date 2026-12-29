"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { colorOf, money, type Product } from "./data"
import { ProductPicture } from "./pictures"
import type { Shop } from "./use-shop"

/** One square of the sheet. The dots repaint the picture, the plus adds that color. */
export function ProductCell({ product, shop }: { product: Product; shop: Shop }) {
  const [picked, setPicked] = React.useState<string>()
  const color =
    picked ?? product.colors.find((id) => shop.filters.colors.includes(id)) ?? product.colors[0]
  const inBag = shop.lines
    .filter((line) => line.product === product)
    .reduce((sum, line) => sum + line.count, 0)
  const { sizes, stock } = product
  const note = !stock ? "Sold out" : stock < 5 ? `Only ${stock} left` : product.age < 14 ? "New" : null
  const button = (
    <Button
      variant="outline"
      size="icon"
      disabled={inBag >= stock}
      aria-label={`Add ${product.name} in ${colorOf(color).name.toLowerCase()}`}
    />
  )

  return (
    <li className="group/cell relative -mr-px -mb-px flex flex-col border-r border-b p-3 transition-colors duration-150 hover:bg-muted/50 motion-reduce:transition-none sm:p-4">
      {note ? (
        <p className={cn("absolute top-3 left-3 text-xs sm:top-4 sm:left-4", stock ? "font-medium" : "text-muted-foreground")}>
          {note}
        </p>
      ) : null}
      <ProductPicture
        id={product.id}
        className={cn("mt-6 mb-3", !stock && "opacity-45")}
      />
      <div className="flex flex-1 flex-col text-sm">
        <h3 className="font-medium">
          <a
            href="#"
            className="outline-none after:absolute after:inset-0 focus-visible:after:ring-3 focus-visible:after:ring-ring/50 focus-visible:after:ring-inset"
          >
            {product.name}
          </a>
        </h3>
        <p className="text-muted-foreground tabular-nums">
          {sizes.length > 1 ? `${money(sizes[0].price)} to ${money(sizes[sizes.length - 1].price)}` : money(sizes[0].price)}
        </p>
        <div className="mt-auto flex min-h-11 items-center gap-2 pt-3">
          <div role="group" aria-label={`Colors of ${product.name}`} className="relative z-1 -ml-1 flex flex-1">
            {product.colors.length === 1 ? null : product.colors.map((id) => (
              <button
                key={id}
                type="button"
                aria-label={colorOf(id).name}
                aria-pressed={id === color}
                onClick={() => setPicked(id)}
                className="group/dot flex size-6 items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span
                  style={{ backgroundColor: colorOf(id).value }}
                  className="size-3.5 rounded-full ring-1 ring-foreground/15 ring-offset-2 ring-offset-card group-aria-pressed/dot:ring-[1.5px] group-aria-pressed/dot:ring-foreground"
                />
              </button>
            ))}
          </div>
          {inBag ? (
            <span className="text-xs text-muted-foreground tabular-nums max-sm:sr-only">{inBag} in bag</span>
          ) : null}
          <div className="relative z-1">
            {!stock ? null : sizes.length > 1 ? (
              <DropdownMenu>
                <DropdownMenuTrigger render={button}>
                  <PlusIcon />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Which size?</DropdownMenuLabel>
                    {sizes.map((size, i) => (
                      <DropdownMenuItem key={size.name} onClick={() => shop.add({ product, color, size: i })}>
                        {size.name}
                        <span className="ml-auto text-muted-foreground tabular-nums">{money(size.price)}</span>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              React.cloneElement(button, { onClick: () => shop.add({ product, color, size: 0 }) }, <PlusIcon />)
            )}
          </div>
        </div>
      </div>
    </li>
  )
}
