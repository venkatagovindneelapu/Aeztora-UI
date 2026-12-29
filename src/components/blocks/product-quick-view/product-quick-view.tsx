"use client"

import * as React from "react"

import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { Bag, lineKey, type BagLine } from "./bag"
import { productOf, products, type ColorId, type Shape } from "./data"
import { ProductTile } from "./product-tile"
import { QuickView } from "./quick-view"
import { SpareParts } from "./spare-parts"

const kinds = ["All", ...new Set(products.map((item) => item.kind))]

/** The first tile is the large one, and the last one closes the gap in the row. */
const looks: Partial<Record<Shape, "lead" | "wide">> = { lounge: "lead", bench: "wide" }

export function ProductQuickView() {
  const [kind, setKind] = React.useState("All")
  const [colors, setColors] = React.useState(
    () => Object.fromEntries(products.map((item) => [item.id, item.colors[0]])) as Record<Shape, ColorId>
  )
  const [current, setCurrent] = React.useState<Shape>("lounge")
  const [viewing, setViewing] = React.useState(false)
  const [lines, setLines] = React.useState<BagLine[]>([])
  const [bagOpen, setBagOpen] = React.useState(false)

  const shown = products.filter((item) => kind === "All" || item.kind === kind)
  const paint = (id: Shape) => (color: ColorId) => setColors({ ...colors, [id]: color })

  function step(by: 1 | -1) {
    const at = shown.findIndex((item) => item.id === current)
    setCurrent(shown[(at + by + shown.length) % shown.length].id)
  }

  function add(line: BagLine) {
    const same = lines.find((item) => lineKey(item) === lineKey(line))
    setLines(
      same
        ? lines.map((item) => (item === same ? { ...item, count: item.count + line.count } : item))
        : [line, ...lines]
    )
    setViewing(false)
    setBagOpen(true)
  }

  return (
    <section aria-labelledby="quick-view-title" className="w-full bg-background px-4 py-14 text-foreground sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
          <div className="max-w-2xl">
            <h2 id="quick-view-title" className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Six pieces. Built to be taken apart.
            </h2>
            <p className="mt-4 text-pretty text-muted-foreground sm:text-lg">
              Everything from Lodd comes flat, goes together with one key and can be repaired part by part.
            </p>
          </div>
          <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
            <SegmentedControl size="lg" aria-label="Kind" value={kind} onValueChange={(value) => setKind(value as string)}>
              {kinds.map((item) => (
                <SegmentedControlItem key={item} value={item} className="max-sm:px-2!">
                  {item}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <Bag
              lines={lines}
              open={bagOpen}
              onOpenChange={setBagOpen}
              onRemove={(line) => setLines(lines.filter((item) => item !== line))}
            />
          </div>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-2 sm:mt-10 sm:gap-3 lg:grid-cols-4">
          {shown.map((product) => (
            <ProductTile
              key={product.id}
              product={product}
              look={kind === "All" ? looks[product.id] : undefined}
              color={colors[product.id]}
              onColorChange={paint(product.id)}
              onOpen={() => {
                setCurrent(product.id)
                setViewing(true)
              }}
            />
          ))}
          {kind === "All" ? <SpareParts /> : null}
        </ul>
      </div>

      <QuickView
        product={productOf(current)}
        color={colors[current]}
        open={viewing}
        onOpenChange={setViewing}
        onColorChange={paint(current)}
        onStep={step}
        onAdd={(item) => add({ ...item, id: current })}
      />
    </section>
  )
}
