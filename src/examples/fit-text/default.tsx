"use client"

import * as React from "react"

import { FitText } from "@/components/ui/fit-text"
import { Slider } from "@/components/ui/slider"

export default function FitTextDemo() {
  const [height, setHeight] = React.useState(120)

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <div className="flex h-60 flex-col justify-end">
        <FitText style={{ height }}>STRETCH</FitText>
      </div>
      <Slider
        aria-label="Height of the word"
        value={height}
        onValueChange={(value) => setHeight(Number(value))}
        min={24}
        max={240}
        valueLabel="active"
        formatValue={(value) => `${value} px`}
      />
    </div>
  )
}
