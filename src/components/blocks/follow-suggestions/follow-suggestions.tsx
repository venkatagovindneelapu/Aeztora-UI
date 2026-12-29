"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { PlusIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { suggestions, type Suggestion } from "./data"
import { Face } from "./face"

const PLACES = 4
const move = { type: "spring", bounce: 0.12, duration: 0.6 } as const

function Card({ person, onFollow, onSkip }: { person: Suggestion; onFollow: () => void; onSkip: () => void }) {
  const [large, ...small] = person.photos
  return (
    <div className="flex h-full flex-col rounded-xl bg-muted p-1 ring-1 ring-foreground/5">
      <div className="relative grid grid-cols-[2fr_1fr] grid-rows-2 gap-1">
        <img src={samplePhoto(large)} alt="" className="row-span-2 aspect-square size-full rounded-lg object-cover" />
        {small.map((photo) => (
          <img key={photo} src={samplePhoto(photo)} alt="" className="size-full min-h-0 rounded-lg object-cover" />
        ))}
        <button type="button" aria-label={`Skip ${person.name}`} onClick={onSkip} className="absolute top-1.5 right-1.5 flex size-8 items-center justify-center rounded-lg bg-background text-muted-foreground shadow-control outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
          <XIcon aria-hidden className="size-4" />
        </button>
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3">
        <motion.span layoutId={`face-${person.name}`} transition={move} className="relative z-10 -mt-7 w-fit rounded-full">
          <Face name={person.name} size="xl" className="ring-4 ring-muted" />
        </motion.span>
        <h3 className="mt-2 font-semibold">{person.name}</h3>
        <p className="text-xs text-muted-foreground">{person.place}</p>
        <p className="mt-2 mb-4 text-sm leading-relaxed text-pretty">{person.line}</p>
        <div className="mt-auto flex items-center gap-2 border-t pt-3 text-xs text-muted-foreground">
          <span className="flex -space-x-1.5">
            {person.shared.map((name) => (
              <Face key={name} name={name} size="xs" className="ring-2 ring-muted" />
            ))}
          </span>
          <span className="min-w-0 truncate">{person.why}</span>
        </div>
        <Button size="lg" className="mt-3 w-full" onClick={onFollow}>
          <PlusIcon />
          Follow
        </Button>
      </div>
    </div>
  )
}

/** Follow somebody and their portrait moves to the row at the top. Press it there to take it back. */
export function FollowSuggestions() {
  const [queue, setQueue] = React.useState(suggestions.map((person) => person.name))
  const [follows, setFollows] = React.useState<string[]>([])
  const shown = queue.slice(0, PLACES).map((name) => suggestions.find((person) => person.name === name)!)

  const drop = (name: string) => setQueue((all) => all.filter((item) => item !== name))

  return (
    <section aria-labelledby="follow-title" className="mx-auto w-full max-w-7xl px-4 pt-8 pb-24 sm:px-6 md:pb-14 lg:px-8">
      <div className="mb-5 flex min-h-12 flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <h2 id="follow-title" className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
            People worth following
          </h2>
          <p aria-live="polite" className="mt-1 text-sm text-muted-foreground">
            {follows.length ? `You follow ${follows.length} new ${follows.length === 1 ? "person" : "people"}. Press a portrait to take it back.` : "Picked from people you know and things you like."}
          </p>
        </div>
        <ul className="flex -space-x-2">
          {follows.map((name) => (
            <motion.li key={name} layout="position" className="relative hover:z-10">
              <button
                type="button"
                aria-label={`Stop following ${name}`}
                title={name}
                onClick={() => {
                  setFollows(follows.filter((item) => item !== name))
                  setQueue([name, ...queue])
                }}
                className="block rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <motion.span layoutId={`face-${name}`} transition={move} className="block rounded-full">
                  <Face name={name} size="lg" className="ring-3 ring-background" />
                </motion.span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
      {shown.length ? (
        <ul className="relative -mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((person) => (
              <motion.li key={person.name} layout="position" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.18 } }} transition={move} className={cn("w-68 shrink-0 snap-start sm:w-auto")}>
                <Card
                  person={person}
                  onSkip={() => drop(person.name)}
                  onFollow={() => {
                    drop(person.name)
                    setFollows((all) => [...all, person.name])
                  }}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed py-16 text-center">
          <p className="text-sm text-muted-foreground">That was everybody for today. We look for new people every morning.</p>
          <Button
            variant="outline"
            onClick={() => setQueue(suggestions.map((person) => person.name).filter((name) => !follows.includes(name)))}
          >
            Show the skipped ones again
          </Button>
        </div>
      )}
    </section>
  )
}
