"use client"

import * as React from "react"

import { AsyncButton } from "@/components/ui/async-button"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { askToJoin, codeFrom, type Workspace } from "./data"

export function JoinForm({
  onAsked,
  onBack,
}: {
  onAsked: (workspace: Workspace) => void
  onBack: () => void
}) {
  const id = React.useId()
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [text, setText] = React.useState("")
  const [error, setError] = React.useState<string>()
  const [busy, setBusy] = React.useState(false)

  React.useEffect(() => inputRef.current?.focus(), [])

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (busy) return
    const code = codeFrom(text)
    const problem = !code
      ? "Paste the link or type the code."
      : code.length < 6
        ? "That code is too short. It has at least 6 characters."
        : undefined
    setError(problem)
    if (problem) return inputRef.current?.focus()

    setBusy(true)
    const workspace = await askToJoin(code)
    setBusy(false)
    if (workspace) return onAsked(workspace)
    setError("No workspace uses this code. Ask for a new one.")
    inputRef.current?.select()
  }

  return (
    <form noValidate onSubmit={submit}>
      <FieldGroup>
        <Field data-invalid={Boolean(error)}>
          <FieldLabel htmlFor={id}>Invite link or code</FieldLabel>
          <Input
            ref={inputRef}
            id={id}
            name="invite"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="signpost.so/join/7wq-kd2"
            value={text}
            onChange={(event) => {
              setText(event.target.value)
              setError(undefined)
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={`${id}-note`}
          />
          {error ? (
            <FieldError id={`${id}-note`} className="text-balance">
              {error}
            </FieldError>
          ) : (
            <FieldDescription id={`${id}-note`}>
              Any member can send you one, from their settings.
            </FieldDescription>
          )}
        </Field>
        <div className="flex gap-2">
          <AsyncButton
            type="submit"
            status={busy ? "pending" : "idle"}
            pendingText="Asking"
          >
            Ask to join
          </AsyncButton>
          <Button variant="ghost" disabled={busy} onClick={onBack}>
            Cancel
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}
