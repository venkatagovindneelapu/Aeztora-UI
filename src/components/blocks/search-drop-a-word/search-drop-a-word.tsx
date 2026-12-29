"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"

import { firstSearch, fits, numbers, thatFit, things, toWords } from "./data"
import { TellMe } from "./tell-me"
import { Word } from "./word"

export function SearchDropAWord() {
  const calm = useReducedMotion()
  const id = React.useId()
  const [text, setText] = React.useState(firstSearch)
  const [words, setWords] = React.useState(() => toWords(firstSearch))
  const [struck, setStruck] = React.useState<string[]>([])

  const kept = words.filter((word) => !struck.includes(word))
  const found = thatFit(kept)
  // Nothing fits: show what misses only one of the words.
  const near = found.length ? [] : things.filter((thing) => kept.length > 1 && kept.filter((word) => !fits(thing, word)).length === 1)
  const shown = found.length ? found : near

  const title = !kept.length
    ? "No words left to search for"
    : found.length
      ? found.length === 1
        ? "One thing fits now"
        : `${numbers[found.length] ?? found.length} things fit now`
      : kept.length === 1
        ? "Nothing fits this word"
        : `Nothing fits all ${numbers[kept.length].toLowerCase()} words`

  function search(event: React.FormEvent) {
    event.preventDefault()
    setWords(toWords(text))
    setStruck([])
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <div>
          <h1 aria-live="polite" className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
            {title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Strike the word you can live without.</p>
        </div>
        <form role="search" onSubmit={search} className="flex w-full gap-2 sm:w-80">
          <label htmlFor={id} className="sr-only">
            Search the shop
          </label>
          <Input id={id} type="search" value={text} onChange={(event) => setText(event.target.value)} className="h-9" />
          <Button type="submit" size="icon-lg" variant="outline" aria-label="Search">
            <SearchIcon />
          </Button>
        </form>
      </div>

      <ul aria-label="Your words" className="mt-12 flex flex-wrap gap-x-8 gap-y-9 sm:mt-16 sm:gap-x-12 sm:gap-y-12">
        {words.map((word) => (
          <Word
            key={word}
            word={word}
            struck={struck.includes(word)}
            without={thatFit(kept.filter((other) => other !== word)).length}
            onToggle={() => setStruck((all) => (all.includes(word) ? all.filter((other) => other !== word) : [...all, word]))}
          />
        ))}
      </ul>

      <div className="mt-14 min-h-72 sm:mt-20">
        <h2 className="text-sm font-medium">{found.length ? "In the shop" : near.length ? "One word away" : "Nothing close to it either. Try other words."}</h2>
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((thing) => {
              const missing = words.filter((word) => !fits(thing, word))
              return (
                <motion.li
                  key={thing.id}
                  layout={calm ? false : "position"}
                  initial={calm ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ type: "spring", stiffness: 320, damping: 34 }}
                >
                  <a href={`#${thing.id}`} className="group block rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                    <span className="block overflow-hidden rounded-lg ring-1 ring-foreground/10">
                      <img src={samplePhoto(thing.photo)} alt={thing.alt} className="aspect-4/3 w-full md:aspect-3/2 object-cover transition-transform duration-300 group-hover:scale-103 motion-reduce:transition-none" />
                    </span>
                    <span className="mt-3 flex items-baseline justify-between gap-3 text-sm">
                      <span className="font-medium">{thing.name}</span>
                      <span className="tabular-nums">${thing.price}</span>
                    </span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{missing.length ? `Not ${missing.join(", not ")}` : "Has every word"}</span>
                  </a>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ul>
      </div>

      <div className="mt-14">
        <TellMe words={words} />
      </div>
    </section>
  )
}
