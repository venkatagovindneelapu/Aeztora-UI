"use client"

import * as React from "react"
import { RotateCcwIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { cn } from "@/lib/utils"
import { clock, draft, measure } from "./measure"
import { Page } from "./page"

const GOAL = 150
const LONG = 24
const speeds = [
  { id: "eyes", name: "To read", words: 238 },
  { id: "voice", name: "Out loud", words: 150 },
]

export function BentoWriting() {
  const [text, setText] = React.useState(draft)
  const [caret, setCaret] = React.useState<number | null>(null)
  const [echo, setEcho] = React.useState<string | null>("bread")
  const [speed, setSpeed] = React.useState("voice")
  const field = React.useRef<HTMLTextAreaElement>(null)
  const { words, sentences, echoes } = React.useMemo(() => measure(text), [text])
  const now = caret === null ? undefined : sentences.find((sentence) => caret >= sentence.from && caret <= sentence.to)
  const longest = Math.max(1, ...sentences.map((sentence) => sentence.words))
  const marked = echoes.some((item) => item.word === echo) ? echo : null
  const pace = speeds.find((item) => item.id === speed)?.words ?? 150

  const jump = (from: number, to: number) => {
    field.current?.focus({ preventScroll: true })
    field.current?.setSelectionRange(from, to)
    setCaret(from)
  }

  return (
    <section className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.15fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
          <h2 className="font-heading text-4xl leading-[1.02] font-semibold tracking-tight text-balance md:col-span-2 lg:col-span-1">The margin reads along while you write.</h2>
          <Page className="md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1" text={text} onText={setText} caret={caret !== null} onCaret={setCaret} echo={marked} sentence={now} field={field} />

          <div className="lg:col-start-1 lg:row-start-2">
            <h3 className="border-t border-foreground pt-3 text-sm font-medium">Rhythm</h3>
            <p className="mt-1 text-sm text-pretty text-muted-foreground">One line for each sentence, as long as it is. Press one to find it.</p>
            <div className="mt-3">
              {sentences.map((sentence, index) => {
                const on = sentence === now
                return (
                  <button key={index} type="button" aria-label={`Sentence ${index + 1}, ${sentence.words} words`} onClick={() => jump(sentence.from, sentence.to)} className="group flex h-6 w-full items-center gap-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:h-8">
                    <span
                      className={cn("h-2.5 w-full origin-left transition-[scale,background-color] duration-300 ease-out motion-reduce:transition-none", on ? "bg-brand" : sentence.words > LONG ? "bg-warning" : "bg-foreground/25 group-hover:bg-foreground/60")}
                      style={{ scale: `${sentence.words / longest} 1` }}
                    />
                    <span className={cn("w-5 text-right text-xs tabular-nums", on ? "text-foreground" : "text-muted-foreground")}>{sentence.words}</span>
                  </button>
                )
              })}
            </div>
            <p aria-live="polite" className="mt-3 text-sm text-muted-foreground">
              {sentences.some((sentence) => sentence.words > LONG) ? <><span className="font-medium text-warning">Long:</span> more than {LONG} words in one breath.</> : "Nothing to run out of breath on."}
            </p>
          </div>

          <div className="flex flex-col gap-10 lg:col-start-3 lg:row-span-2 lg:row-start-1">
            <div>
              <h3 className="border-t border-foreground pt-3 text-sm font-medium">Today</h3>
              <p className="mt-2 font-heading text-7xl leading-none font-semibold tracking-tighter"><NumberTicker value={words} duration={0.3} /></p>
              <div className="mt-4 grid grid-cols-15 gap-1" aria-hidden>
                {Array.from({ length: GOAL / 5 }, (_, i) => <span key={i} className={cn("aspect-square transition-colors duration-300", words >= (i + 1) * 5 ? "bg-foreground" : "bg-foreground/12")} />)}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{words >= GOAL ? "That is the 150 you promised. Stop or go on." : `${GOAL - words} words until the 150 you promised.`}</p>
            </div>
            <div>
              <h3 className="border-t border-foreground pt-3 text-sm font-medium">Said more than once</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {echoes.map((item) => (
                  <button key={item.word} type="button" aria-pressed={marked === item.word} onClick={() => setEcho(marked === item.word ? null : item.word)} className={cn("flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", marked === item.word ? "border-warning bg-warning/20" : "hover:bg-muted")}>
                    {item.word}
                    <span className="text-xs text-muted-foreground tabular-nums">{item.count}</span>
                  </button>
                ))}
                {!echoes.length && <p className="text-sm text-muted-foreground">Every word earns its place.</p>}
              </div>
            </div>
            <div>
              <h3 className="border-t border-foreground pt-3 text-sm font-medium">How long it takes</h3>
              <p aria-live="off" className="mt-2 font-heading text-5xl leading-none font-semibold tracking-tight tabular-nums">{clock((words / pace) * 60)}</p>
              <SegmentedControl aria-label="How it is read" value={speed} onValueChange={(next) => setSpeed(String(next))} size="sm" className="mt-4">
                {speeds.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.name}</SegmentedControlItem>)}
              </SegmentedControl>
            </div>
            <Button variant="outline" className="mt-auto self-start" onClick={() => { setText(draft); setCaret(null) }}>
              <RotateCcwIcon data-icon="inline-start" aria-hidden />
              Bring the first draft back
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
