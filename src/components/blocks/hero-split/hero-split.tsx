import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { TranscriptPlayer } from "./transcript-player"

const facts = [
  { term: "An hour of tape", detail: "Ready in 4 minutes" },
  { term: "Languages", detail: "62, also two at once" },
  { term: "Your recordings", detail: "Stay in your own storage" },
]

export function HeroSplit() {
  return (
    <section className="w-full bg-background px-4 py-14 text-foreground sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center">
        <div>
          <h1 className="text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
            Find the sentence. Hear how they said it.
          </h1>
          <p className="mt-5 max-w-md text-balance text-muted-foreground sm:text-lg">
            Earshot writes down your interviews and ties every word to the tape.
            Click one and you are back in the room.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Button size="lg" className="px-4">
              Upload a recording
            </Button>
            <Button size="lg" variant="ghost" className="px-3">
              See prices
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
          <dl className="mt-10 max-w-md divide-y border-y text-sm lg:mt-14">
            {facts.map((fact) => (
              <div key={fact.term} className="flex justify-between gap-6 py-2.5">
                <dt className="text-muted-foreground">{fact.term}</dt>
                <dd className="text-right font-medium">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <TranscriptPlayer />
      </div>
    </section>
  )
}
