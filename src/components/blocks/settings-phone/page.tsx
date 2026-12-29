"use client"

import { Slider } from "@/components/ui/slider"

import { nights, paces, sizes, stops, type PageId, type State } from "./data"
import { ChoiceRows, Rows, SwitchRow } from "./rows"

/** What stands on one page of the settings. */
export function Page({ id, state, onChange }: { id: PageId; state: State; onChange: (values: Partial<State>) => void }) {
  if (id === "stop")
    return (
      <Rows note="The app opens with the next tram from here.">
        <ChoiceRows
          label="Home stop"
          options={stops.map((stop) => ({
            value: stop.id,
            name: stop.name,
            note: `Line ${stop.line}, ${stop.metres} metres${stop.stairs ? ", with stairs" : ""}`,
          }))}
          value={state.stop}
          onChange={(stop) => onChange({ stop })}
        />
      </Rows>
    )
  if (id === "walk")
    return (
      <Rows note="We use it for every walk in the app.">
        <ChoiceRows
          label="How you walk"
          options={paces.map((pace) => ({ ...pace, note: `${Math.round(1000 / pace.value)} minutes for a kilometre` }))}
          value={state.pace}
          onChange={(pace) => onChange({ pace })}
        />
      </Rows>
    )
  if (id === "avoid")
    return (
      <Rows note="A way without these can take longer. We tell you how much.">
        <SwitchRow name="Stairs" note="Only stops with a ramp or a lift" checked={state.stairs} onChange={(stairs) => onChange({ stairs })} />
        <SwitchRow name="Full trams" note="We show the next one with seats" checked={state.crowds} onChange={(crowds) => onChange({ crowds })} />
        <SwitchRow name="More than one change" checked={state.changes} onChange={(changes) => onChange({ changes })} />
      </Rows>
    )
  if (id === "leave")
    return (
      <div className="grid gap-6">
        <Rows>
          <div className="px-4 pt-5 pb-6">
            <p className="font-heading text-5xl font-semibold tracking-tight tabular-nums" aria-hidden>
              {state.warn}
              <span className="text-xl font-normal text-muted-foreground"> min before</span>
            </p>
            <Slider
              aria-label="Minutes before you have to go"
              min={0}
              max={15}
              value={state.warn}
              onValueChange={(warn) => onChange({ warn: warn as number })}
              formatValue={(value) => (value ? `${value} minutes` : "Off")}
              className="mt-7"
            />
          </div>
          <SwitchRow name="Say it out loud" note="Only with headphones in" checked={state.voice} onChange={(voice) => onChange({ voice })} />
        </Rows>
      </div>
    )
  if (id === "quiet")
    return (
      <div className="grid gap-6">
        <Rows>
          <SwitchRow name="Quiet at night" note="Until six in the morning" checked={state.quiet} onChange={(quiet) => onChange({ quiet })} />
        </Rows>
        {state.quiet && (
          <Rows title="From">
            <ChoiceRows
              label="Quiet from"
              options={nights.map((night) => ({ value: night, name: night }))}
              value={state.quietFrom}
              onChange={(quietFrom) => onChange({ quietFrom })}
            />
          </Rows>
        )}
      </div>
    )
  return (
    <Rows note="The tram card shows how it will look.">
      <div className="flex items-center gap-4 px-4 py-6">
        <span aria-hidden className="text-sm font-medium">
          A
        </span>
        <Slider
          aria-label="Text size"
          min={-1}
          max={3}
          marks
          value={state.text}
          onValueChange={(text) => onChange({ text: text as number })}
          formatValue={(value) => sizes[value + 1]}
          className="flex-1"
        />
        <span aria-hidden className="text-3xl font-medium">
          A
        </span>
      </div>
      <SwitchRow name="Bold letters" checked={state.bold} onChange={(bold) => onChange({ bold })} />
    </Rows>
  )
}
