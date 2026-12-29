"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import type { Details } from "./data"

type Name = keyof Details
type Errors = Partial<Record<Name, string>>

function check(details: Details): Errors {
  const errors: Errors = {}
  if (!details.name.trim()) errors.name = "Type the name for the booking."
  if (!details.email.trim()) errors.email = "Type your email, so we can send the booking."
  else if (!/^\S+@\S+\.\S{2,}$/.test(details.email.trim()))
    errors.email = "That email is not complete. Write it like name@example.com."
  if (details.phone.trim() && details.phone.replace(/\D/g, "").length < 7)
    errors.phone = "That number is too short. Check it, or leave it empty."
  if (!details.bike.trim()) errors.bike = "Tell us which bike, for example a blue city bike."
  return errors
}

export function DetailsStep({
  details,
  onChange,
  onSubmit,
}: {
  details: Details
  onChange: (details: Details) => void
  onSubmit: () => void
}) {
  const id = React.useId()
  const form = React.useRef<HTMLFormElement>(null)
  const [tried, setTried] = React.useState(false)
  const errors = tried ? check(details) : {}

  const row = (name: Name, label: string, input: React.ComponentProps<typeof Input>, hint?: string) => (
    <Field data-invalid={Boolean(errors[name])} className="content-start gap-1.5">
      <FieldLabel htmlFor={`${id}-${name}`}>{label}</FieldLabel>
      <Input
        id={`${id}-${name}`}
        name={name}
        size="lg"
        value={details[name]}
        onChange={(event) => onChange({ ...details, [name]: event.target.value })}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] || hint ? `${id}-${name}-note` : undefined}
        {...input}
      />
      {errors[name] ? (
        <FieldError id={`${id}-${name}-note`}>{errors[name]}</FieldError>
      ) : hint ? (
        <FieldDescription id={`${id}-${name}-note`}>{hint}</FieldDescription>
      ) : null}
    </Field>
  )

  return (
    <form
      ref={form}
      noValidate
      className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5"
      onSubmit={(event) => {
        event.preventDefault()
        const [first] = Object.keys(check(details))
        if (!first) return onSubmit()
        setTried(true)
        form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus()
      }}
    >
      {row("name", "Name", { autoComplete: "name", required: true })}
      {row("email", "Email", { type: "email", autoComplete: "email", inputMode: "email", required: true })}
      {row("bike", "Your bike", { autoComplete: "off", placeholder: "Blue city bike, 28 inch", required: true })}
      {row("phone", "Phone (optional)", { type: "tel", autoComplete: "tel", inputMode: "tel" }, "Only if we find something to ask about.")}
      <Field className="gap-1.5 sm:col-span-2">
        <FieldLabel htmlFor={`${id}-note`}>Anything we should know? (optional)</FieldLabel>
        <Textarea
          id={`${id}-note`}
          name="note"
          rows={2}
          className="px-3"
          value={details.note}
          onChange={(event) => onChange({ ...details, note: event.target.value })}
          placeholder="It clicks when I pedal uphill."
        />
      </Field>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:col-span-2">
        <Button type="submit" size="lg" className="px-4 max-sm:w-full">
          Book this time
        </Button>
        <p className="text-sm text-muted-foreground">You pay at the workshop, after the work.</p>
      </div>
    </form>
  )
}
