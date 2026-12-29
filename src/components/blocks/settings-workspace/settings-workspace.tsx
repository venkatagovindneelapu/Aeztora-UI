"use client"

import * as React from "react"

import { Field, FieldDescription, FieldError, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { first, groups, type Settings } from "./data"
import { ExampleCard } from "./example-card"
import { SaveBar } from "./save-bar"

export function SettingsWorkspace() {
  const [saved, setSaved] = React.useState(first)
  const [settings, setSettings] = React.useState(first)
  const change = (next: Partial<Settings>) => setSettings((now) => ({ ...now, ...next }))
  const noName = settings.name.trim() === ""
  const badEmail = !/^\S+@\S+\.\S+$/.test(settings.email)

  return (
    <section aria-labelledby="settings-workspace-title" className="@container mx-auto w-full max-w-360 px-4 pt-6 pb-4 sm:px-6">
      <h1 id="settings-workspace-title" className="mb-4 font-heading text-xl font-semibold tracking-tight">Settings</h1>
      <div className="rounded-lg bg-card ring-1 ring-foreground/10">
        <div className="grid grid-cols-1 @4xl:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="divide-y @4xl:border-r">
            <Group title="Company" note="Stands on every waybill and invoice.">
              <Field data-invalid={noName || undefined}>
                <FieldLabel htmlFor="workspace-name">Company name</FieldLabel>
                <Input id="workspace-name" aria-invalid={noName || undefined} value={settings.name} onChange={(event) => change({ name: event.target.value })} />
                {noName ? <FieldError>Type a name. Papers cannot be made without one.</FieldError> : null}
              </Field>
              <Field data-invalid={badEmail || undefined}>
                <FieldLabel htmlFor="workspace-email">Answers go to</FieldLabel>
                <Input id="workspace-email" type="email" aria-invalid={badEmail || undefined} value={settings.email} onChange={(event) => change({ email: event.target.value })} />
                {badEmail ? <FieldError>This is not a full address. It needs an @ and a dot.</FieldError> : <FieldDescription>When a customer answers a message.</FieldDescription>}
              </Field>
            </Group>
            {groups.map((group) => (
              <Group key={group.title} title={group.title} note={group.note}>
                {group.choices.map((choice) => (
                  <Field key={choice.id}>
                    <FieldTitle id={`workspace-${choice.id}`}>{choice.label}</FieldTitle>
                    <SegmentedControl fullWidth aria-labelledby={`workspace-${choice.id}`} value={settings[choice.id]} onValueChange={(value) => change({ [choice.id]: value })}>
                      {choice.options.map((option) => <SegmentedControlItem key={option.value} value={option.value}>{option.label}</SegmentedControlItem>)}
                    </SegmentedControl>
                  </Field>
                ))}
              </Group>
            ))}
          </div>
          <div className="@max-4xl:border-t"><ExampleCard settings={settings} /></div>
        </div>
        <SaveBar saved={saved} settings={settings} isReady={!noName && !badEmail} onSave={() => setSaved(settings)} onUndo={() => setSettings(saved)} />
      </div>
    </section>
  )
}

function Group({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <fieldset className="grid gap-x-8 gap-y-4 px-4 py-5 @2xl:grid-cols-[11rem_minmax(0,1fr)]">
      <div>
        <legend className="contents text-sm font-medium">{title}</legend>
        <p className="mt-1 text-sm text-pretty text-muted-foreground">{note}</p>
      </div>
      <div className="grid gap-4 @xl:grid-cols-2">{children}</div>
    </fieldset>
  )
}
