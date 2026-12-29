"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"

import { months, works, type Answers, type missing } from "./data"

const choice =
  "border px-4 py-3 text-left text-lg font-medium outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:text-muted-foreground disabled:line-through aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-brand-foreground enabled:hover:bg-muted enabled:aria-pressed:hover:bg-brand"

/** The questions of one fold. */
export function FoldFields({ step, answers, problem, onChange }: { step: number; answers: Answers; problem: ReturnType<typeof missing>; onChange: <K extends keyof Answers>(key: K, value: Answers[K]) => void }) {
  const id = React.useId()
  const text = (key: "boat" | "name" | "phone") => ({
    id: `${id}-${key}`,
    value: answers[key],
    "aria-invalid": problem?.field === key ? true : undefined,
    "aria-describedby": problem?.field === key ? `${id}-error` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => onChange(key, event.target.value),
    className: "h-12 px-3 text-lg",
  })
  const error = <FieldError id={`${id}-error`}>{problem?.text}</FieldError>

  if (step === 0)
    return (
      <div>
        <div className="grid gap-2 sm:grid-cols-2">
          {works.map((work) => (
            <button key={work} type="button" aria-pressed={answers.work === work} onClick={() => onChange("work", work)} className={choice}>
              {work}
            </button>
          ))}
        </div>
        <div className="mt-3">{error}</div>
      </div>
    )

  if (step === 1)
    return (
      <div className="grid gap-8">
        <Field data-invalid={problem ? true : undefined}>
          <FieldLabel htmlFor={`${id}-boat`}>Her name</FieldLabel>
          <Input {...text("boat")} placeholder="Annelies" />
          {error}
        </Field>
        <div>
          <div className="mb-4 flex items-baseline justify-between text-sm font-medium">
            <span>Length</span>
            <span className="font-heading text-4xl font-semibold tracking-tight tabular-nums">{answers.length} m</span>
          </div>
          <Slider aria-label="Length in metres" min={4} max={18} value={answers.length} onValueChange={(value) => onChange("length", Array.isArray(value) ? value[0] : (value as number))} />
          <p className="mt-3 text-sm text-muted-foreground">{answers.length > 14 ? "Only fits on the outer slip, so the tide has a say." : "Fits in the shed, mast up to 16 metres."}</p>
        </div>
      </div>
    )

  if (step === 2)
    return (
      <div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {months.map((month) => (
            <button key={month.name} type="button" disabled={!month.free} aria-pressed={answers.month === month.name} onClick={() => onChange("month", month.name)} className={choice}>
              {month.name}
              <span className={cn("block text-sm font-normal", answers.month === month.name ? "" : "text-muted-foreground")}>{month.free ? `${month.free} free` : "Full"}</span>
            </button>
          ))}
        </div>
        <div className="mt-3">{error}</div>
      </div>
    )

  if (step === 3)
    return (
      <Field>
        <FieldLabel htmlFor={`${id}-more`}>Only if there is something</FieldLabel>
        <Textarea id={`${id}-more`} rows={5} maxRows={7} maxLength={300} showCount value={answers.more} onChange={(event) => onChange("more", event.target.value)} placeholder="The bilge pump runs all night. The key hangs in the harbour office." />
      </Field>
    )

  return (
    <div className="grid gap-5">
      <Field data-invalid={problem?.field === "name" ? true : undefined}>
        <FieldLabel htmlFor={`${id}-name`}>Your name</FieldLabel>
        <Input {...text("name")} autoComplete="name" />
        {problem?.field === "name" ? error : null}
      </Field>
      <Field data-invalid={problem?.field === "phone" ? true : undefined}>
        <FieldLabel htmlFor={`${id}-phone`}>Phone</FieldLabel>
        <Input {...text("phone")} type="tel" autoComplete="tel" placeholder="01326 555 0140" />
        {problem?.field === "phone" ? error : null}
      </Field>
    </div>
  )
}
