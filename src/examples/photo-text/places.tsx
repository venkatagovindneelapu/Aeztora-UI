"use client"

import * as React from "react"
import { PhotoText } from "@/components/ui/photo-text"
import { cn } from "@/lib/utils"
import { samplePhoto } from "@/lib/sample-photos"

// Sample photos. Put your own in their place.
const places = [
  { name: "Coast", photo: "coast", line: "Eleven coves, one path." },
  { name: "Ridge", photo: "ridge", line: "Up before the sun is." },
  { name: "Street", photo: "street", line: "Mews, steps and back lanes." },
]

export default function PhotoTextPlaces() {
  const [at, setAt] = React.useState(0)
  return (
    <div className="@container flex w-full max-w-lg flex-col gap-5">
      <h2 aria-live="polite">
        <PhotoText src={samplePhoto(places[at].photo)} drift="none" className="text-[25cqw] brightness-90 saturate-125 dark:brightness-125">
          {places[at].name}
        </PhotoText>
      </h2>
      <p className="text-sm text-muted-foreground">{places[at].line}</p>
      <div className="flex gap-2">
        {places.map((place, i) => (
          <button
            key={place.name}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            className={cn(
              "relative h-12 flex-1 overflow-hidden rounded-lg ring-1 ring-foreground/10 outline-none transition-opacity focus-visible:ring-3 focus-visible:ring-ring/50",
              i === at ? "after:absolute after:inset-0 after:rounded-lg after:border-2 after:border-foreground" : "opacity-60 hover:opacity-100"
            )}
          >
            <img src={samplePhoto(place.photo)} alt={place.name} className="size-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
