"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"

import { models, parts, question, type ModelId } from "./data"
import { PartRow } from "./part-row"
import { ResultLetter, type Picks } from "./result-letter"

export function AiBestOfThree() {
  const [picks, setPicks] = React.useState<Picks>({ opening: "A", reason: "A", help: "B" })
  const [edits, setEdits] = React.useState<Record<string, string>>({})

  function take(part: string, model: ModelId) {
    setPicks({ ...picks, [part]: model })
    // Another text was taken, so what was typed over the old one goes.
    setEdits(Object.fromEntries(Object.entries(edits).filter(([id]) => id !== part)))
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="grid gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-end">
        <div>
          <p className="text-sm text-muted-foreground">You asked three models</p>
          <h2 className="mt-3 max-w-3xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{question}</h2>
        </div>
        <p className="text-sm text-muted-foreground lg:pb-1">None of them got it all right. Take the best part of each.</p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-start">
        <div className="min-w-0">
          <div className="hidden gap-4 pb-3 text-sm sm:grid sm:grid-cols-3">
            {models.map((model) => (
              <div key={model.id} className="flex items-center gap-2">
                <span className="flex size-6 items-center justify-center bg-foreground font-mono text-xs text-background">{model.id}</span>
                <span className="font-medium">{model.name}</span>
                <span className="text-muted-foreground tabular-nums">{model.time}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-auto"
                  aria-label={`Take everything from ${model.name}`}
                  onClick={() => {
                    setPicks(Object.fromEntries(parts.map((part) => [part.id, model.id])))
                    setEdits({})
                  }}
                >
                  Take all
                </Button>
              </div>
            ))}
          </div>
          {parts.map((part) => (
            <PartRow key={part.id} part={part} picked={picks[part.id]} onPick={(model) => take(part.id, model)} />
          ))}
        </div>
        <div className="lg:sticky lg:top-6">
          <ResultLetter picks={picks} edits={edits} onEdit={(id, text) => setEdits({ ...edits, [id]: text })} />
        </div>
      </div>
    </section>
  )
}
