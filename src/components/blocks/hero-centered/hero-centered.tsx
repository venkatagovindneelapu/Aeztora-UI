import { PlayIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { DayBoard } from "./day-board"

export function HeroCentered() {
  return (
    <section className="w-full overflow-hidden bg-background px-4 pt-16 pb-16 text-foreground sm:px-6 sm:pt-24 lg:px-8">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h1 className="text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-6xl">
          Plan the day before the phone starts ringing
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-muted-foreground sm:text-lg">
          Fettle puts every repair, technician and van on one board. Give a job
          to a gap and the customer gets a text with the time.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Button size="lg" className="px-4">
            Start free for 30 days
          </Button>
          <Button size="lg" variant="outline" className="px-3.5">
            <PlayIcon data-icon="inline-start" />
            Watch a day
          </Button>
        </div>
      </div>
      <DayBoard />
    </section>
  )
}
