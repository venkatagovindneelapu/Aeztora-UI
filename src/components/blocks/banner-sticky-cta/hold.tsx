"use client"

import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { cn } from "@/lib/utils"

import { starts, type Start } from "./trip"

export interface HoldProps {
  start: Start
  onStart: (start: Start) => void
  held: boolean
  onHeld: (held: boolean) => void
}

/** The date and the button. The page and the bar share one state, so they never disagree. */
export function Hold({ start, onStart, held, onHeld, className, dates = true }: HoldProps & { className?: string; dates?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {dates ? (
        <NativeSelect
          size="lg"
          aria-label="Start date"
          value={start.id}
          disabled={held}
          onChange={(event) => onStart(starts.find((item) => item.id === event.target.value) ?? starts[0])}
          className="min-w-30"
        >
          {starts.map((item) => (
            <NativeSelectOption key={item.id} value={item.id}>
              {item.name}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      ) : null}
      <Button size="lg" variant={held ? "outline" : "default"} onClick={() => onHeld(!held)} className="min-w-32 flex-1 px-3.5">
        {held ? (
          <>
            <CheckIcon data-icon="inline-start" className="text-success" />
            Place held
          </>
        ) : (
          "Hold my place"
        )}
      </Button>
    </div>
  )
}
