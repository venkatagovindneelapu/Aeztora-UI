"use client"

import * as React from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"

import { clock } from "./data"

const marks = [12, 18, 24, 30, 36].map((value) => ({ value, label: clock(value) }))

export function QuietHours({ onSave }: { onSave: () => void }) {
  const [on, setOn] = React.useState(true)
  const [hours, setHours] = React.useState<number[]>([23, 32])
  const length = hours[1] - hours[0]

  return (
    <section aria-labelledby="quiet-title" className="min-w-0">
      <div className="flex items-center justify-between gap-4">
        <h2 id="quiet-title" className="text-sm font-medium">
          Quiet hours
        </h2>
        <Switch
          aria-labelledby="quiet-title"
          checked={on}
          onCheckedChange={(next) => {
            setOn(next)
            onSave()
          }}
        />
      </div>
      <p className="mt-1 text-sm text-pretty text-muted-foreground">
        {on
          ? `No push or chat for ${length} ${length === 1 ? "hour" : "hours"}, from ${clock(hours[0])} to ${clock(hours[1])}. Email still arrives.`
          : "Off. Push and chat reach you at any hour."}
      </p>
      <Slider
        className="mt-5"
        aria-label="Quiet hours"
        thumbLabels={["Quiet hours start", "Quiet hours end"]}
        min={12}
        max={36}
        minStepsBetweenValues={1}
        marks={marks}
        formatValue={clock}
        disabled={!on}
        value={hours}
        onValueChange={(value) => setHours(value as number[])}
        onValueCommitted={onSave}
      />
      <Field orientation="horizontal" data-disabled={!on} className="mt-4">
        <Checkbox id="quiet-tonight" defaultChecked disabled={!on} onCheckedChange={onSave} />
        <FieldLabel htmlFor="quiet-tonight" className="font-normal">
          Let through changes to a show that is on today
        </FieldLabel>
      </Field>
    </section>
  )
}
