"use client"

import { cn } from "@/lib/utils"
import { EyeIcon } from "lucide-react"

import { Pattern } from "@/components/ui/pattern"

import { ColorDots } from "./color-dots"
import { money, type ColorId, type Product } from "./data"
import { Furniture } from "./furniture"

/** One product. The whole tile opens it, and the dots repaint it in place. */
export function ProductTile({
  product,
  color,
  onColorChange,
  onOpen,
  look = "plain",
}: {
  product: Product
  color: ColorId
  onColorChange: (color: ColorId) => void
  onOpen: () => void
  /** `lead` is the large dark tile, `wide` spans two columns. */
  look?: "plain" | "lead" | "wide"
}) {
  const lead = look === "lead"
  return (
    <li
      className={cn(
        "group/tile relative isolate flex flex-col overflow-hidden rounded-xl bg-card text-card-foreground shadow-raised ring-1 ring-foreground/10 transition-shadow duration-200 hover:shadow-floating motion-reduce:transition-none",
        lead && "dark bg-background text-foreground col-span-2 lg:row-span-2",
        look === "wide" && "col-span-2 sm:grid sm:grid-cols-[1fr_1.35fr] sm:grid-rows-[1fr_auto]"
      )}
    >
      <div className={cn("flex items-start justify-between gap-3 p-4", lead ? "sm:p-6" : "max-sm:p-3")}>
        <div>
          <p className="font-mono text-[0.6875rem] tracking-[0.08em] text-muted-foreground uppercase">{product.kind}</p>
          <h3 className={cn("mt-1 font-medium", lead && "text-2xl font-semibold tracking-tight sm:text-3xl")}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={onOpen}
              className="text-left outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-ring/60 focus-visible:after:ring-inset"
            >
              {product.name}
            </button>
          </h3>
          <p className={cn("mt-0.5 text-sm text-muted-foreground", lead ? "mt-1.5 sm:text-base" : look === "plain" && "max-sm:hidden")}>{product.line}</p>
        </div>
        <span
          aria-hidden
          className="pointer-events-none flex size-8 shrink-0 items-center justify-center rounded-lg bg-card text-muted-foreground opacity-0 shadow-control ring-1 ring-foreground/10 transition-[opacity,color] duration-150 group-hover/tile:text-foreground group-hover/tile:opacity-100 group-has-focus-visible/tile:opacity-100 motion-reduce:transition-none max-sm:hidden"
        >
          <EyeIcon className="size-4" />
        </span>
      </div>
      <div
        className={cn(
          "relative flex items-center justify-center px-6",
          lead ? "min-h-0 flex-1 py-2 sm:py-4" : "h-36 shrink-0 px-3 sm:h-48",
          look === "wide" && "sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:h-72 sm:py-5 sm:pr-8 sm:pl-0"
        )}
      >
        {lead ? <Pattern variant="grid" size={32} fade="edges" className="-z-1" /> : null}
        <Furniture
          shape={product.id}
          color={color}
          className={cn(
            "h-full w-auto max-w-full transition-transform duration-250 ease-out motion-safe:group-hover/tile:-translate-y-1",
            lead && "h-auto w-full max-w-md"
          )}
        />
      </div>
      <div className={cn("mt-auto flex items-end justify-between gap-3 p-4", lead ? "sm:p-6" : "max-sm:p-3")}>
        <p className={cn("font-medium tabular-nums", lead && "text-xl")}>
          <span className="sr-only">From </span>
          {money(product.price)}
        </p>
        <div className="relative z-1">
          <ColorDots aria-label={`${product.name} color`} ids={product.colors} value={color} onChange={onColorChange} />
        </div>
      </div>
    </li>
  )
}
