"use client"

import * as React from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const places = [
  { id: "porch", name: "Porch", text: "Left in the porch, with a photo sent to you." },
  { id: "neighbour", name: "Neighbour", text: "Handed to number 14. You get their name by text." },
  { id: "counter", name: "Counter", text: "Kept at the post counter for ten days." },
]

export function ReturnPiece({ day }: { day: string }) {
  const [place, setPlace] = React.useState("porch")

  return (
    <>
      <div className="p-4">
        <p className="font-medium">{day} between 10:00 and 12:00</p>
        <p className="text-muted-foreground">You get a text when it is close.</p>
      </div>
      <div className="grid gap-3 border-t p-4">
        <p id="features-steps-place">If nobody is in</p>
        <ToggleGroup
          variant="tray"
          required
          value={[place]}
          onValueChange={([value]) => setPlace(value)}
          aria-labelledby="features-steps-place"
          className="w-full *:flex-1"
        >
          {places.map((item) => (
            <ToggleGroupItem key={item.id} value={item.id}>
              {item.name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p role="status" className="text-pretty text-muted-foreground">
          {places.find((item) => item.id === place)?.text}
        </p>
      </div>
    </>
  )
}
