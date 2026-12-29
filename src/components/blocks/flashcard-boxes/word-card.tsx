"use client"

import { FlipCard, FlipCardBack, FlipCardFront, FlipCardTrigger } from "@/components/ui/flip-card"

import type { Word } from "./data"

export function WordCard({ word, turned, onTurn, box }: { word: Word; turned: boolean; onTurn: (turned: boolean) => void; box: number }) {
  return (
    <FlipCard flipped={turned} onFlippedChange={onTurn} className="h-88 sm:h-96">
      <FlipCardFront className="justify-between overflow-hidden p-5 shadow-floating sm:p-8">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Danish</span>
          <span>Box {box + 1}</span>
        </div>
        <p lang="da" className="text-center font-heading text-6xl leading-none font-semibold tracking-[-0.04em] text-balance sm:text-8xl">
          {word.word}
        </p>
        <p className="text-center text-sm text-muted-foreground">Say it out loud, then turn the card</p>
        <FlipCardTrigger cover aria-label={`Turn the card: ${word.word}`} />
      </FlipCardFront>
      <FlipCardBack className="overflow-hidden shadow-floating">
        <img src={word.photo} alt={word.alt} className="absolute inset-0 size-full object-cover" />
        <div className="relative mx-2 mt-auto mb-2 bg-card/95 p-4 sm:mx-3 sm:mb-3 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <p className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{word.meaning}</p>
            <p className="font-mono text-sm text-muted-foreground">{word.say}</p>
          </div>
          <p className="mt-2 text-sm text-pretty">
            <span lang="da" className="font-medium">
              {word.sentence}
            </span>{" "}
            <span className="text-muted-foreground">{word.english}</span>
          </p>
        </div>
        <FlipCardTrigger cover aria-label="Turn the card back" />
      </FlipCardBack>
    </FlipCard>
  )
}
