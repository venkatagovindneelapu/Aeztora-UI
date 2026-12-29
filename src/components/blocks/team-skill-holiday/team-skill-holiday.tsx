"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { crew, type Name, skills } from "./data"

const list = (words: string[]) => (words.length < 2 ? words.join("") : `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`)

/** A team by skill, in large words. Send people away and the words that go with them are struck out. */
export function TeamSkillHoliday() {
  const [away, setAway] = React.useState<Name[]>(["Bettina"])
  const [word, setWord] = React.useState<string | null>(null)
  const [person, setPerson] = React.useState<Name | null>(null)
  const here = (who: Name[]) => who.filter((name) => !away.includes(name))
  const lost = skills.filter((skill) => here(skill.who).length === 0)
  const thin = skills.filter((skill) => here(skill.who).length === 1)
  const looked = skills.find((skill) => skill.name === word)

  return (
    <section aria-labelledby="skill-title" className="w-full bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
          <h2 id="skill-title" className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
            What we can do at Cutwater Yard, and who may go on holiday
          </h2>
          <Button variant="outline" onClick={() => setAway([])} disabled={away.length === 0}>
            Everybody back
          </Button>
        </div>

        <ul className="mt-8 grid grid-cols-4 gap-px sm:grid-cols-8">
          {crew.map((name) => {
            const gone = away.includes(name)
            const dim = looked ? !looked.who.includes(name) : false
            return (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={gone}
                  aria-label={gone ? `${name} is away. Call back` : `Send ${name} on holiday`}
                  onClick={() => setAway(gone ? away.filter((one) => one !== name) : [...away, name])}
                  onPointerEnter={() => setPerson(name)}
                  onPointerLeave={() => setPerson(null)}
                  onFocus={() => setPerson(name)}
                  onBlur={() => setPerson(null)}
                  className="group block w-full text-left outline-none"
                >
                  <span className="relative block aspect-square overflow-hidden bg-muted group-focus-visible:ring-3 group-focus-visible:ring-ring">
                    {/* Sample photos. Put your own in their place. */}
                    <img src={facePhoto(name)} alt="" className={cn("size-full object-cover transition-[translate,opacity,filter] duration-500 ease-out motion-reduce:transition-none", gone && "translate-y-[72%] grayscale", dim && "opacity-25")} />
                  </span>
                  <span className={cn("mt-2 flex flex-wrap justify-between gap-x-2 text-sm font-medium", gone && "text-muted-foreground")}>
                    {name}
                    {gone && <span className="font-normal">away</span>}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-1 sm:gap-x-9 sm:gap-y-2">
          {skills.map((skill) => {
            const left = here(skill.who).length
            const lit = person ? skill.who.includes(person) : word ? word === skill.name : true
            return (
              <li key={skill.name}>
                <button
                  type="button"
                  aria-label={`${skill.name}. ${left === 0 ? "Nobody here can" : `${left} here can`}`}
                  aria-pressed={word === skill.name}
                  onClick={() => setWord(word === skill.name ? null : skill.name)}
                  onPointerEnter={(event) => event.pointerType === "mouse" && setWord(skill.name)}
                  onPointerLeave={(event) => event.pointerType === "mouse" && setWord(null)}
                  className={cn("relative font-heading text-[1.75rem] leading-tight font-semibold tracking-tight outline-none transition-colors duration-300 focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-5xl lg:text-6xl", left === 0 || !lit ? "text-muted-foreground/60" : "text-foreground")}
                >
                  {skill.name}
                  <span aria-hidden className={cn("absolute top-[54%] left-0 h-0.75 w-full origin-left bg-destructive transition-transform duration-500 ease-out motion-reduce:transition-none sm:h-1", left === 0 ? "scale-x-100" : "scale-x-0")} />
                  <span aria-hidden className={cn("ml-1 inline-block align-super text-sm font-medium tracking-normal tabular-nums sm:text-base", left === 0 ? "text-destructive" : left === 1 ? "text-warning" : "text-muted-foreground")}>
                    {left}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <div aria-live="polite" className="mt-10 grid min-h-28 gap-x-12 gap-y-4 border-t pt-5 text-pretty sm:grid-cols-2">
          <p>
            <span className="font-medium">{lost.length === 0 ? "Everything can go on. " : `With ${list(away)} away, `}</span>
            <span className="text-muted-foreground">{lost.length === 0 ? "Go, all of you who are packed." : `${list(lost.slice(0, 3).map((skill) => skill.waits))}${lost.length > 3 ? `, and ${lost.length - 3} more ${lost.length === 4 ? "thing waits" : "things wait"}` : ""}.`}</span>
          </p>
          {thin.length > 0 && (
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">Only one left: </span>
              {list(thin.map((skill) => `${here(skill.who)[0]} (${skill.name.charAt(0).toLowerCase()}${skill.name.slice(1)})`))}.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
