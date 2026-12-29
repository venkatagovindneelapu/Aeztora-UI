"use client"

import * as React from "react"
import { BellOffIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

import { channels, defaultChoices, digests, type ChannelId, type Choices } from "./data"
import { Matrix } from "./matrix"
import { PauseMenu } from "./pause-menu"
import { QuietHours } from "./quiet-hours"
import { SaveNote, useAutoSave } from "./save-note"

export function SettingsNotifications() {
  const { state, save } = useAutoSave()
  const [choices, setChoices] = React.useState<Choices>(defaultChoices)
  const [active, setActive] = React.useState<Record<ChannelId, boolean>>({
    email: true,
    push: true,
    chat: true,
  })
  const [paused, setPaused] = React.useState("")

  const changed = JSON.stringify(choices) !== JSON.stringify(defaultChoices)

  function choose(event: string, channel: ChannelId, on: boolean) {
    setChoices((current) => ({
      ...current,
      // Kept in the order of the columns, so the same picks always compare equal.
      [event]: channels
        .map((item) => item.id)
        .filter((id) => (id === channel ? on : current[event].includes(id))),
    }))
    save()
  }

  return (
    <div className="min-h-svh w-full bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
        <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Notifications</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              What Lantern Hall tells you about, and where.
            </p>
          </div>
          <div className="flex items-center gap-3 max-sm:flex-row-reverse">
            <SaveNote state={state} />
            <PauseMenu
              onPause={(until) => {
                setPaused(until)
                save()
              }}
            />
          </div>
        </header>

        {paused ? (
          <div
            role="status"
            className="mt-6 flex items-center gap-2.5 rounded-lg border bg-card py-1.5 pr-1.5 pl-3 text-sm"
          >
            <BellOffIcon aria-hidden className="size-4 shrink-0 text-warning" />
            <p className="min-w-0 flex-1">Everything but sign-in emails is paused {paused}.</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setPaused("")
                save()
              }}
            >
              Resume
            </Button>
          </div>
        ) : null}

        <div className="mt-6">
          <Matrix
            choices={choices}
            active={active}
            onChoice={choose}
            onChannel={(channel, on) => {
              setActive((current) => ({ ...current, [channel]: on }))
              save()
            }}
          />
          <div className="mt-3 flex min-h-7 flex-wrap items-center gap-x-5 gap-y-1.5 px-5.25 text-[0.8rem] text-muted-foreground">
            {channels.map((channel) => (
              <span key={channel.id} className="flex items-center gap-1.5">
                <channel.icon aria-label={channel.name} className="size-3.5" />
                {active[channel.id] ? channel.target : `${channel.name} is off`}
              </span>
            ))}
            {changed ? (
              <Button
                variant="ghost"
                size="sm"
                className="-mr-2.5 ml-auto"
                onClick={() => {
                  setChoices(defaultChoices)
                  save()
                }}
              >
                Reset choices
              </Button>
            ) : null}
          </div>
        </div>

        <div className="mt-8 grid gap-x-12 gap-y-8 border-t pt-8 md:grid-cols-[minmax(0,1fr)_15rem]">
          <QuietHours onSave={save} />
          <section aria-labelledby="digest-title">
            <h2 id="digest-title" className="text-sm font-medium">
              How often to email
            </h2>
            <RadioGroup
              className="mt-3 gap-3"
              aria-labelledby="digest-title"
              defaultValue="now"
              onValueChange={save}
            >
              {digests.map((digest) => (
                <label key={digest.value} className="flex items-start gap-2.5 text-sm">
                  <RadioGroupItem value={digest.value} className="mt-0.5" />
                  <span>
                    {digest.label}
                    <span className="block text-muted-foreground">{digest.note}</span>
                  </span>
                </label>
              ))}
            </RadioGroup>
          </section>
        </div>
      </div>
    </div>
  )
}
