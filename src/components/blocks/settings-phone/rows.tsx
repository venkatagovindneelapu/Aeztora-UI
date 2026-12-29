"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { RadioGroup } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"

/** A box of rows, all big enough for a thumb. */
export function Rows({ title, note, children }: { title?: string; note?: string; children: React.ReactNode }) {
  return (
    <section>
      {title && <h3 className="px-1 pb-2 text-sm text-muted-foreground">{title}</h3>}
      <div className="divide-y border bg-card shadow-control">{children}</div>
      {note && <p className="px-1 pt-2 text-sm text-pretty text-muted-foreground">{note}</p>}
    </section>
  )
}

/** The whole row is the switch, so you can't miss it. */
export function SwitchRow({ name, note, checked, onChange }: { name: string; note?: string; checked: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-4 py-2.5 active:bg-muted">
      <span>
        <span className="block font-medium">{name}</span>
        {note && <span className="block text-sm text-muted-foreground">{note}</span>}
      </span>
      <Switch size="lg" checked={checked} onCheckedChange={onChange} />
    </label>
  )
}

export function ChoiceRows<Value extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: { value: Value; name: string; note?: string }[]
  value: Value
  onChange: (value: Value) => void
}) {
  return (
    <RadioGroup value={value} onValueChange={(next) => onChange(next as Value)} aria-label={label} className="gap-0 divide-y">
      {options.map((option) => (
        <Radio.Root
          key={option.value}
          value={option.value}
          className="group flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-4 py-2.5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted"
        >
          <span>
            <span className="block font-medium">{option.name}</span>
            {option.note && <span className="block text-sm text-muted-foreground">{option.note}</span>}
          </span>
          <CheckIcon aria-hidden className={cn("size-5 text-brand opacity-0 transition-opacity group-data-checked:opacity-100")} />
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}
