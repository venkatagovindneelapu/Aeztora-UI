"use client"

import * as React from "react"
import { GiantLetter, LetterPicker } from "./letter"
import { SpacingGame } from "./spacing-game"
import { Figures, Tester, Weights } from "./tester"

export function BentoTypeface() {
  const [letter, setLetter] = React.useState("g")
  const [weight, setWeight] = React.useState(600)

  return (
    <section className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-px border border-foreground bg-foreground md:grid-cols-2 lg:grid-cols-12">
          <GiantLetter letter={letter} weight={weight} onWeight={setWeight} className="lg:col-span-5 lg:row-span-2" />
          <div className="flex flex-col justify-between gap-8 bg-background p-5 sm:p-6 lg:col-span-4">
            <h2 className="font-heading text-4xl leading-none font-semibold tracking-tight text-balance sm:text-5xl">A plain letter, drawn 412 times</h2>
            <p className="text-sm text-pretty text-muted-foreground">Marl has one family, five weights and no decoration. Try it before you read about it.</p>
          </div>
          <Figures className="md:max-lg:order-3 lg:col-span-3" />
          <Tester weight={weight} className="md:max-lg:order-4 md:col-span-2 lg:col-span-7" />
          <Weights weight={weight} onWeight={setWeight} className="md:max-lg:order-2 lg:col-span-3" />
          <LetterPicker letter={letter} onLetter={setLetter} weight={weight} className="md:max-lg:order-5 md:col-span-2 lg:col-span-5" />
          <SpacingGame weight={weight} className="md:max-lg:order-6 md:col-span-2 lg:col-span-4" />
        </div>
      </div>
    </section>
  )
}
