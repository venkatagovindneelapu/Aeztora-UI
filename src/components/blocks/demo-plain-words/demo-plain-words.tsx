"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRightIcon, CheckIcon, RotateCcwIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { NumberTicker } from "@/components/ui/number-ticker"

import { countWords, piecesOf, plain, sample, sentencesOf, stiffWords, swapAll, swapOne } from "./check"
import { Rhythm } from "./rhythm"

const type = "p-4 text-base leading-7 whitespace-pre-wrap break-words sm:p-7 sm:text-lg sm:leading-8"

const marks = {
  plain: "",
  long: "bg-warning/20",
  stiff: "bg-brand/30",
  both: "bg-brand/30 shadow-[inset_0_-2px_0] shadow-warning",
}

export function DemoPlainWords() {
  const [text, setText] = React.useState(sample)
  const sentences = sentencesOf(text)
  const stiff = stiffWords(text)
  const long = sentences.filter((sentence) => sentence.long).length
  const words = countWords(text)

  return (
    <section
      aria-labelledby="demo-plain-words-title"
      className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2
            id="demo-plain-words-title"
            className="max-w-3xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
          >
            Paste the stiffest letter you have
          </h2>
          <p className="max-w-xs text-pretty text-muted-foreground">
            It is checked right here on the page. Nothing you write is sent anywhere.
          </p>
        </div>

        <div className="mt-10 grid border bg-card text-card-foreground shadow-raised sm:mt-14 lg:grid-cols-[minmax(0,1fr)_24rem]">
          <div className="flex flex-col">
            {/* The marks lie behind the text field. Both use the same type, so they stay on the words. */}
            <div className="relative grid flex-1">
              <div aria-hidden className={cn("pointer-events-none min-h-104 text-transparent [grid-area:1/1]", type)}>
                {piecesOf(text).map((piece, at) => (
                  <span key={at} className={cn("box-decoration-clone transition-colors duration-200", marks[piece.kind])}>
                    {piece.text}
                  </span>
                ))}
                {"\n"}
              </div>
              <textarea
                aria-label="Your text"
                value={text}
                onChange={(event) => setText(event.target.value)}
                spellCheck={false}
                className={cn("size-full resize-none overflow-hidden bg-transparent outline-none [grid-area:1/1] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset", type)}
              />
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t px-4 py-3 text-sm sm:px-7">
              <span className="flex items-center gap-2">
                <span aria-hidden className="h-3 w-5 bg-brand/40" />
                Stiff word
              </span>
              <span className="flex items-center gap-2">
                <span aria-hidden className="h-3 w-5 bg-warning/40" />
                Long sentence
              </span>
              <span className="ml-auto flex gap-1.5">
                <Button variant="ghost" size="icon" aria-label="Bring back the first letter" onClick={() => setText(sample)}>
                  <RotateCcwIcon />
                </Button>
                <CopyButton value={text} variant="outline">
                  Copy text
                </CopyButton>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-8 border-t p-4 sm:p-7 lg:border-t-0 lg:border-l">
            <div>
              <h3 className="flex items-baseline justify-between text-sm font-medium">
                Sentences
                <span className="font-normal text-muted-foreground tabular-nums">
                  {long === 0 ? "none too long" : `${long} too long`}
                </span>
              </h3>
              <div className="mt-3">
                <Rhythm sentences={sentences} />
              </div>
            </div>
            <div className="flex min-h-64 flex-col">
              <h3 className="flex items-center justify-between text-sm font-medium">
                <span>
                  <NumberTicker value={stiff.length} className="text-3xl font-semibold tracking-tight" />{" "}
                  {stiff.length === 1 ? "stiff word" : "stiff words"}
                </span>
                {stiff.length > 1 ? (
                  <Button size="sm" onClick={() => setText(swapAll(text))}>
                    Swap all
                  </Button>
                ) : null}
              </h3>
              <ul aria-label="Words to swap" className="mt-3 mb-5 flex flex-wrap content-start gap-1.5">
                <AnimatePresence mode="popLayout" initial={false}>
                  {stiff.map((word) => (
                    <motion.li key={word} layout="position" exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.18 }}>
                      <button
                        type="button"
                        onClick={() => setText(swapOne(text, word))}
                        aria-label={`Change ${word} to ${plain[word]}`}
                        className="flex h-8 items-center gap-1.5 border bg-background px-2 text-sm transition-colors outline-none hover:border-brand focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        <span className="text-muted-foreground">{word}</span>
                        <ArrowRightIcon aria-hidden className="size-3 text-muted-foreground" />
                        <span className="font-medium">{plain[word]}</span>
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
                {stiff.length === 0 && words > 0 ? (
                  <li className={cn("flex items-center gap-2 text-sm", long === 0 ? "text-success" : "text-muted-foreground")}>
                    <CheckIcon aria-hidden className="size-4" />
                    {long === 0 ? "Reads the way you talk." : "None left. Now cut the long sentence in two."}
                  </li>
                ) : null}
              </ul>
              <p aria-live="polite" className="mt-auto border-t pt-4 text-sm text-muted-foreground tabular-nums">
                {words} words, {Math.max(1, Math.round(words / 4))} seconds to read
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
