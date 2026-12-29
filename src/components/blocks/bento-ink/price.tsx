"use client"

import { NumberTicker } from "@/components/ui/number-ticker"
import { Slider } from "@/components/ui/slider"

import { Caption } from "./caption"
import { pricePerMinute } from "./data"
import type { Pass } from "./use-pass"

export function Price({ pass }: { pass: Pass }) {
  const { minutes, satellite } = pass

  return (
    <div className="flex flex-1 flex-col p-5">
      <Caption title="What you pay" />
      <p className="text-7xl leading-[1.2] font-semibold tracking-[-0.05em]">
        <NumberTicker value={minutes * pricePerMinute} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} />
      </p>
      <p className="mt-1 text-sm text-pretty text-muted-foreground">
        For {minutes} {minutes === 1 ? "minute" : "minutes"} of dish time. {satellite.name} is in view for {satellite.minutes}.
      </p>
      <div aria-hidden className="mt-auto flex gap-1 pt-6">
        {Array.from({ length: satellite.minutes }, (_, i) => (
          <span
            key={i}
            className={
              i < minutes
                ? "h-7 flex-1 rounded-xs border border-foreground bg-foreground transition-colors duration-150 motion-reduce:transition-none"
                : "h-7 flex-1 rounded-xs border border-foreground/30 transition-colors duration-150 motion-reduce:transition-none"
            }
          />
        ))}
      </div>
      <Slider
        className="mt-4"
        min={1}
        max={satellite.minutes}
        value={minutes}
        thumbLabels={["Minutes of dish time"]}
        formatValue={(value) => `${value} min`}
        onValueChange={(value) => pass.setMinutes(Array.isArray(value) ? value[0] : (value as number))}
      />
    </div>
  )
}
