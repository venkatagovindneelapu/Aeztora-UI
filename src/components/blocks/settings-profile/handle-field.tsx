"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"

import { takenHandles } from "./data"

/** Checks the name shortly after the last key, the way a server call would. */
export function HandleField({
  value,
  saved,
  error,
  onChange,
}: {
  value: string
  saved: string
  error?: string
  onChange: (value: string) => void
}) {
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const [checking, setChecking] = React.useState(false)

  React.useEffect(() => () => clearTimeout(timer.current), [])

  const changed = value !== saved && value.length >= 3
  const taken = changed && !checking && takenHandles.includes(value)
  const message = error ?? (taken ? `${value} is taken. Try another name.` : undefined)

  return (
    <Field data-invalid={Boolean(message)}>
      <FieldLabel htmlFor="profile-handle">Handle</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText className="font-normal">tolkhuis.example/</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          id="profile-handle"
          className="pl-0!"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={24}
          value={value}
          aria-invalid={Boolean(message)}
          aria-describedby="profile-handle-note"
          onChange={(event) => {
            onChange(event.target.value.toLowerCase().replace(/[^a-z0-9.]/g, ""))
            setChecking(true)
            clearTimeout(timer.current)
            timer.current = setTimeout(() => setChecking(false), 600)
          }}
        />
        {changed && !message ? (
          <InputGroupAddon align="inline-end">
            {checking ? (
              <Spinner aria-label="Checking the handle" />
            ) : (
              <InputGroupText role="status" className="gap-1 text-xs font-normal">
                <CheckIcon aria-hidden className="size-3.5 text-success" />
                Free
              </InputGroupText>
            )}
          </InputGroupAddon>
        ) : null}
      </InputGroup>
      <FieldError id="profile-handle-note">{message}</FieldError>
    </Field>
  )
}
