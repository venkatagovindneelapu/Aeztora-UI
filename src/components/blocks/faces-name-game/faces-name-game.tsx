"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"

import { faces, met, questions } from "./data"
import { FaceTile } from "./face-tile"

/** A wall of faces that teaches their names by asking. Wrong guesses teach a name too. */
export function FacesNameGame() {
  const [at, setAt] = React.useState(0)
  const [known, setKnown] = React.useState<string[]>(met)
  const [wrong, setWrong] = React.useState<string | null>(null)
  const [hint, setHint] = React.useState(false)
  const [note, setNote] = React.useState("Press the face you think it is.")
  const question = questions[at]
  const everybody = known.length === faces.length

  const pick = (name: string) => {
    const face = faces.find((one) => one.name === name)!
    setKnown((old) => (old.includes(name) ? old : [...old, name]))
    if (!question) return setNote(face.line)
    if (name !== question.answer) {
      setWrong(name)
      return setNote(`Not quite. ${face.line}`)
    }
    setWrong(null)
    setHint(false)
    setNote(`Yes, that is ${name}.`)
    setAt(at + 1)
  }

  const start = () => {
    setAt(0)
    setKnown(met)
    setWrong(null)
    setHint(false)
    setNote("Press the face you think it is.")
  }

  return (
    <section aria-labelledby="name-game-title" className="w-full bg-background text-foreground">
      <div className="grid grid-cols-4 gap-px md:grid-cols-6 lg:auto-rows-fr lg:grid-cols-8">
        <div className="col-span-4 flex flex-col justify-between gap-10 px-4 py-12 sm:px-8 md:col-span-6 lg:col-span-4 lg:row-span-2 lg:py-8">
          <div className="flex items-center justify-between gap-4 text-sm">
            <h2 id="name-game-title" className="font-medium">
              Learn the names at Saint Odile Choir School
            </h2>
            <span className="shrink-0 text-muted-foreground tabular-nums">
              {known.length} of {faces.length} names
            </span>
          </div>
          <div>
            <p className="min-h-[2.1em] font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">{question ? question.ask : everybody ? "You know us all." : "You are ready for Monday."}</p>
            <p aria-live="polite" className="mt-4 min-h-6 text-muted-foreground">
              {hint && question ? question.hint : note}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {question ? (
              <>
                <Button size="lg" variant="outline" onClick={() => setHint(true)} disabled={hint}>
                  Give me a hint
                </Button>
                <Button size="lg" variant="ghost" onClick={() => (setAt(at + 1), setHint(false), setWrong(null), setNote("Skipped. Press the face you think it is."))}>
                  Skip
                </Button>
              </>
            ) : (
              <Button size="lg" variant="outline" onClick={start}>
                Start again
              </Button>
            )}
            {!everybody && (
              <Button size="lg" variant="ghost" onClick={() => (setKnown(faces.map((face) => face.name)), setAt(questions.length), setWrong(null), setHint(false), setNote("Here is everybody."))}>
                Show all names
              </Button>
            )}
            <span aria-hidden className="ml-auto flex gap-1">
              {questions.map((one, index) => (
                <span key={one.ask} className={index < at ? "h-4 w-1 bg-foreground" : index === at ? "h-4 w-1 bg-brand" : "h-4 w-1 bg-border"} />
              ))}
            </span>
          </div>
        </div>
        {faces.map((face, index) => (
          <FaceTile key={face.name} face={face} index={index} known={known.includes(face.name)} wrong={wrong === face.name} hinted={hint && question?.answer === face.name && !known.includes(face.name)} onPick={() => pick(face.name)} />
        ))}
      </div>
    </section>
  )
}
