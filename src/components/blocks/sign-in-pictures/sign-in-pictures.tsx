"use client"

import * as React from "react"
import { motion } from "motion/react"
import { SchoolIcon, Undo2Icon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

import { pictureOf, pictures, pupils, today } from "./data"
import { Slots } from "./slots"

export function SignInPictures() {
  const calm = useReducedMotion()
  const [pupil, setPupil] = React.useState(pupils[0])
  const [picked, setPicked] = React.useState<string[]>([])
  const [wrong, setWrong] = React.useState(false)
  const [tries, setTries] = React.useState(0)
  const [inside, setInside] = React.useState(false)

  const begin = (next = pupil) => {
    setPupil(next)
    setPicked([])
    setWrong(false)
    setTries(0)
    setInside(false)
  }

  const tap = (id: string) => {
    const next = wrong ? [id] : [...picked, id]
    setWrong(false)
    setPicked(next)
    if (next.length < 3) return
    if (next.join() === pupil.key.join()) return setInside(true)
    setWrong(true)
    setTries(tries + 1)
  }

  const help = pupil.key.map((id) => pictureOf(id)?.name.toLowerCase()).join(", ")

  return (
    <section className="flex min-h-svh w-full flex-col bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-2 font-medium"><SchoolIcon className="size-5" />Elm Lane School, class 1b</span>
          <a href="#teacher" className="rounded-sm text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">I am a teacher</a>
        </header>

        <div role="group" aria-label="Who are you?" className="mt-6 grid grid-cols-3 gap-2 lg:grid-cols-6">
          {pupils.map((one) => (
            <button key={one.name} type="button" aria-pressed={one.name === pupil.name} onClick={() => begin(one)} className="group/pupil flex min-h-14 items-center gap-2 border p-1.5 text-left outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/60 aria-pressed:border-foreground aria-pressed:bg-card sm:gap-3">
              <span aria-hidden className={cn("flex size-8 shrink-0 items-center justify-center font-heading text-xl sm:size-10 font-semibold text-background transition-opacity group-not-aria-pressed/pupil:opacity-45", one.tone)}>{one.name[0]}</span>
              <span className="truncate font-heading text-sm font-medium sm:text-lg">{one.name}</span>
            </button>
          ))}
        </div>

        <div className="grid flex-1 content-center items-center gap-8 py-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{inside ? `Hello ${pupil.name}!` : "Tap your three pictures"}</h1>
            <div className="mt-6 sm:mt-8"><Slots picked={picked} wrong={wrong} tries={tries} calm={calm} /></div>
            <div className="mt-4 flex min-h-12 items-center justify-between gap-4">
              <p aria-live="polite" className={cn("text-lg", wrong && "font-medium text-destructive")}>
                {inside ? "All three are right." : wrong ? (tries > 2 ? "Ask your teacher for help." : "Not quite. Try again!") : picked.length ? `${3 - picked.length} more` : "Start with number 1."}
              </p>
              {inside ? (
                <Button size="lg" variant="outline" className="h-12 px-5 text-base" onClick={() => begin()}>Bye bye</Button>
              ) : (
                <Button size="lg" variant="outline" className="h-12 px-5 text-base" disabled={!picked.length} onClick={() => { setPicked(wrong ? [] : picked.slice(0, -1)); setWrong(false) }}><Undo2Icon data-icon="inline-start" />Back</Button>
              )}
            </div>
            {/* Only for trying the block. */}
            {inside ? null : <p className="mt-2 text-sm text-muted-foreground">Preview: {pupil.name} taps {help}.</p>}
          </div>

          {inside ? (
            <motion.ol initial={calm ? false : { opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", stiffness: 180, damping: 24 }} className="border-t">
              {today.map((one) => (
                <li key={one.time} className="flex items-baseline gap-6 border-b py-6 font-heading text-2xl font-medium tracking-tight sm:py-8 sm:text-4xl"><span className="w-24 shrink-0 text-muted-foreground tabular-nums sm:w-32">{one.time}</span>{one.what}</li>
              ))}
            </motion.ol>
          ) : (
            <ul className="grid grid-cols-3 gap-2 sm:gap-3">
              {pictures.map((picture) => {
                const used = picked.includes(picture.id) && !wrong
                return (
                  <li key={picture.id}>
                    <button type="button" aria-label={picture.name} disabled={used} onClick={() => tap(picture.id)} className="group/picture relative block aspect-square w-full overflow-hidden outline-none focus-visible:ring-4 focus-visible:ring-ring active:scale-95 disabled:opacity-20 motion-safe:transition-[scale,opacity]">
                      <img src={picture.src} alt="" className="size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/picture:scale-108" />
                      <span className="absolute inset-x-0 bottom-0 bg-background/90 py-1 text-center text-sm font-medium sm:py-1.5 sm:text-base">{picture.name}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
