"use client"

import * as React from "react"
import { LoadMore } from "@/components/ui/load-more"
import { samplePhoto } from "@/lib/sample-photos"

// Sample photos. Put your own in their place.
const things = [
  { photo: "vase", alt: "A vase", name: "Reed vase", price: "$58" },
  { photo: "jar", alt: "A jar", name: "Pantry jar", price: "$22" },
  { photo: "bowl", alt: "A bowl", name: "Everyday bowl", price: "$34" },
  { photo: "teapot", alt: "A teapot", name: "Two-cup teapot", price: "$76" },
  { photo: "plate", alt: "A plate", name: "Dinner plate", price: "$28" },
  { photo: "candle", alt: "A candle", name: "Beeswax candle", price: "$19" },
  { photo: "towel", alt: "A towel", name: "Waffle towel", price: "$24" },
  { photo: "soap", alt: "A bar of soap", name: "Olive soap", price: "$9" },
  { photo: "pitcher", alt: "A pitcher", name: "Water pitcher", price: "$49" },
]

export default function LoadMoreDemo() {
  const [shown, setShown] = React.useState(3)
  const [loading, setLoading] = React.useState(false)

  function load() {
    setLoading(true)
    setTimeout(() => {
      setShown((now) => Math.min(things.length, now + 3))
      setLoading(false)
    }, 1100)
  }

  return (
    <div className="w-full max-w-md">
      <ul className="grid grid-cols-3 gap-3 text-sm">
        {things.slice(0, shown).map((thing) => (
          <li key={thing.name} className="min-w-0">
            <img src={samplePhoto(thing.photo)} alt={thing.alt} className="aspect-4/3 w-full rounded-lg object-cover" />
            <p className="mt-1.5 truncate font-medium">{thing.name}</p>
            <p className="text-muted-foreground tabular-nums">{thing.price}</p>
          </li>
        ))}
      </ul>
      <LoadMore className="mt-2" status={loading ? "loading" : shown === things.length ? "end" : "idle"} shown={shown} total={things.length} onLoad={load} endLabel="That is the whole shelf" />
    </div>
  )
}
