"use client"

import * as React from "react"
import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

import type { Risk, Score } from "./data"

type Errors = { title?: string; plan?: string }

function ScoreSelect({ name, label }: { name: string; label: string }) {
  return (
    <Field>
      <FieldLabel htmlFor={`risk-${name}`}>{label}</FieldLabel>
      <NativeSelect
        id={`risk-${name}`}
        name={name}
        defaultValue="2"
        className="w-full"
      >
        <NativeSelectOption value="1">Low</NativeSelectOption>
        <NativeSelectOption value="2">Medium</NativeSelectOption>
        <NativeSelectOption value="3">High</NativeSelectOption>
      </NativeSelect>
    </Field>
  )
}

export function AddRiskDialog({
  owners,
  onAdd,
}: {
  owners: string[]
  onAdd: (risk: Omit<Risk, "id">) => void
}) {
  const [open, setOpen] = React.useState(false)
  const [errors, setErrors] = React.useState<Errors>({})

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const title = String(form.get("title")).trim()
    const plan = String(form.get("plan")).trim().replace(/\.$/, "")

    const next: Errors = {}
    if (!title) next.title = "Say what could go wrong."
    if (!plan) next.plan = "Say what you will do about it."
    setErrors(next)
    const first = Object.keys(next)[0]
    if (first) {
      event.currentTarget
        .querySelector<HTMLInputElement>(`[name=${first}]`)
        ?.focus()
      return
    }

    onAdd({
      title,
      plan,
      owner: String(form.get("owner")),
      chance: Number(form.get("chance")) as Score,
      harm: Number(form.get("harm")) as Score,
    })
    setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (next) setErrors({})
      }}
    >
      <DialogTrigger render={<Button variant="outline" size="sm" />}>
        <PlusIcon data-icon="inline-start" />
        Add risk
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add risk</DialogTitle>
          <DialogDescription>
            Chance and harm decide where it lands in the grid.
          </DialogDescription>
        </DialogHeader>
        <form noValidate onSubmit={submit} className="grid gap-4">
          <FieldGroup className="gap-4">
            <Field data-invalid={Boolean(errors.title)}>
              <FieldLabel htmlFor="risk-title">What could go wrong?</FieldLabel>
              <Input
                id="risk-title"
                name="title"
                autoComplete="off"
                placeholder="Brake levers arrive late"
                aria-invalid={Boolean(errors.title)}
                aria-describedby="risk-title-error"
              />
              <FieldError id="risk-title-error">{errors.title}</FieldError>
            </Field>
            <Field data-invalid={Boolean(errors.plan)}>
              <FieldLabel htmlFor="risk-plan">What will you do?</FieldLabel>
              <Input
                id="risk-plan"
                name="plan"
                autoComplete="off"
                placeholder="Borrow 20 sets from the old model"
                aria-invalid={Boolean(errors.plan)}
                aria-describedby="risk-plan-error"
              />
              <FieldError id="risk-plan-error">{errors.plan}</FieldError>
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <ScoreSelect name="chance" label="Chance" />
              <ScoreSelect name="harm" label="Harm" />
            </div>
            <Field>
              <FieldLabel htmlFor="risk-owner">Owner</FieldLabel>
              <NativeSelect id="risk-owner" name="owner" className="w-full">
                {owners.map((owner) => (
                  <NativeSelectOption key={owner} value={owner}>
                    {owner}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button type="submit">Add risk</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
