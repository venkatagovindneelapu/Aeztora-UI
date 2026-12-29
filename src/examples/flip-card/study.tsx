"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { FlipCard, FlipCardBack, FlipCardFront, FlipCardTrigger } from "@/components/ui/flip-card";

const words = [
  { word: "la marea", meaning: "the tide", example: "La marea sube a las seis." },
  { word: "el muelle", meaning: "the pier", example: "Nos vemos en el muelle." },
  { word: "la niebla", meaning: "the fog", example: "Hoy hay mucha niebla." },
  { word: "el faro", meaning: "the lighthouse", example: "El faro es muy antiguo." },
];

export default function FlipCardStudy() {
  const [open, setOpen] = React.useState<string[]>(["la marea"]);
  const all = open.length === words.length;

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex items-center justify-between gap-3 text-sm">
        <p className="font-medium">
          At the harbour <span className="font-normal text-muted-foreground tabular-nums">{open.length} of {words.length} shown</span>
        </p>
        <Button variant="outline" size="sm" onClick={() => setOpen(all ? [] : words.map((item) => item.word))}>
          {all ? "Hide answers" : "Show answers"}
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {words.map(({ word, meaning, example }) => (
          <FlipCard
            key={word}
            axis="vertical"
            className="h-32"
            flipped={open.includes(word)}
            onFlippedChange={(next) => setOpen((now) => (next ? [...now, word] : now.filter((item) => item !== word)))}
          >
            <FlipCardFront className="items-center justify-center p-3 text-center">
              <p lang="es" className="font-heading text-lg font-semibold tracking-tight">{word}</p>
              <FlipCardTrigger cover aria-label={`Show the meaning of ${word}`} />
            </FlipCardFront>
            <FlipCardBack className="items-center justify-center gap-1 bg-primary p-3 text-center text-primary-foreground">
              <p className="font-heading text-lg font-semibold tracking-tight">{meaning}</p>
              <p lang="es" className="text-xs opacity-80">{example}</p>
              <FlipCardTrigger cover aria-label={`Hide the meaning of ${word}`} />
            </FlipCardBack>
          </FlipCard>
        ))}
      </div>
    </div>
  );
}
