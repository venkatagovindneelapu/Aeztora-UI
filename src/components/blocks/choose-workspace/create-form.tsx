"use client"

import * as React from "react"

import { AsyncButton } from "@/components/ui/async-button"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

import { createWorkspace, domain, regions, type Workspace } from "./data"

export function CreateForm({
  startWith,
  taken,
  onCreated,
  onBack,
}: {
  startWith: string
  /** Names that are in the list already. */
  taken: string[]
  onCreated: (workspace: Workspace) => void
  onBack: () => void
}) {
  const id = React.useId()
  const nameRef = React.useRef<HTMLInputElement>(null)
  const [name, setName] = React.useState(startWith)
  const [tried, setTried] = React.useState(false)
  const [busy, setBusy] = React.useState(false)

  const problem = !name.trim()
    ? "Give it a name, such as your team."
    : taken.includes(name.trim().toLowerCase())
      ? "You already have a workspace with this name."
      : undefined
  const error = tried ? problem : undefined

  React.useEffect(() => nameRef.current?.focus(), [])

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (busy) return
    setTried(true)
    if (problem) return nameRef.current?.focus()
    setBusy(true)
    onCreated(await createWorkspace(name.trim()))
  }

  return (
    <form noValidate onSubmit={submit}>
      <FieldGroup>
        <Field data-invalid={Boolean(error)}>
          <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
          <Input
            ref={nameRef}
            id={`${id}-name`}
            name="workspace"
            autoComplete="organization"
            placeholder="Lantern Works"
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-name-error` : undefined}
          />
          <FieldError id={`${id}-name-error`}>{error}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor={`${id}-region`}>Where to keep your files</FieldLabel>
          <Select items={regions} defaultValue="eu" name="region">
            <SelectTrigger id={`${id}-region`} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {regions.map((region) => (
                <SelectItem key={region.value} value={region.value}>
                  {region.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldDescription>You can&apos;t change this later.</FieldDescription>
        </Field>

        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor={`${id}-open`}>
              Let colleagues in by themselves
            </FieldLabel>
            <FieldDescription>
              Anyone with a {domain} email can join.
            </FieldDescription>
          </FieldContent>
          <Switch id={`${id}-open`} name="open" defaultChecked />
        </Field>

        <div className="flex gap-2">
          <AsyncButton
            type="submit"
            status={busy ? "pending" : "idle"}
            pendingText="Creating"
          >
            Create workspace
          </AsyncButton>
          <Button variant="ghost" disabled={busy} onClick={onBack}>
            Cancel
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}
