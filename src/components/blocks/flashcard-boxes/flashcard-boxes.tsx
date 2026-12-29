"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { RotateCcwIcon, Undo2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"

import { Boxes, type Slip } from "./boxes"
import { boxes, resting, startBox, words } from "./data"
import { WordCard } from "./word-card"

type Step = { queue: string[]; box: Record<string, number>; done: string[]; last?: string }

const start: Step = { queue: words.map((word) => word.id), box: startBox, done: [] }
/** The sample opens in the middle of a round: three words are done and the fourth card is turned. */
const middle: Step = { queue: words.slice(3).map((word) => word.id), box: { ...startBox, tower: 1, harbour: 2, bread: 0 }, done: ["tower", "harbour", "bread"] }
const marks = [
  { name: "Not yet", note: "Back to box 1" },
  { name: "Nearly", note: "Stays in its box" },
  { name: "I knew it", note: "One box further" },
]
const next = (box: number, mark: number) => (mark === 0 ? 0 : mark === 1 ? box : Math.min(box + 1, boxes.length - 1))

export function FlashcardBoxes() {
  const [history, setHistory] = React.useState<Step[]>([start, middle])
  const [turned, setTurned] = React.useState(true)
  const [from, setFrom] = React.useState<DOMRect | null>(null)
  const [aim, setAim] = React.useState<number>()
  const card = React.useRef<HTMLDivElement>(null)

  const now = history[history.length - 1]
  const word = words.find((item) => item.id === now.queue[0])
  const slips: Slip[] = [...resting.map((item) => ({ ...item, rests: true })), ...now.done.filter((id) => id !== word?.id).map((id) => ({ ...words.find((item) => item.id === id)!, box: now.box[id] }))]
  const known = now.done.filter((id) => now.box[id] > startBox[id]).length
  const tomorrow = now.done.filter((id) => now.box[id] === 0).length

  const answer = (mark: number) => {
    if (!word) return
    const box = next(now.box[word.id], mark)
    const rest = now.queue.slice(1)
    setFrom(card.current?.getBoundingClientRect() ?? null)
    setHistory([...history, { queue: mark === 0 && rest.length ? [...rest, word.id] : rest, box: { ...now.box, [word.id]: box }, done: [...now.done.filter((id) => id !== word.id), word.id], last: word.id }])
    setTurned(false)
    setAim(undefined)
  }
  const back = () => {
    setHistory(history.slice(0, -1))
    setFrom(null)
    setTurned(true)
  }

  return (
    <section
      aria-labelledby="flashcard-boxes-title"
      className="w-full overflow-hidden bg-background py-14 text-foreground sm:py-20"
      onKeyDown={(event) => {
        const mark = ["1", "2", "3"].indexOf(event.key)
        if (mark >= 0 && turned) answer(mark)
      }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="flashcard-boxes-title" className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Twelve words before we land
          </h2>
          <div className="flex items-center gap-3">
            <p aria-live="polite" className="text-sm text-muted-foreground tabular-nums">
              {now.queue.length === 0 ? "All done for today" : `${now.queue.length} left today`}
            </p>
            <Button variant="outline" onClick={back} disabled={history.length === 1}>
              <Undo2Icon />
              Undo
            </Button>
          </div>
        </header>

        <div ref={card} className="relative z-10 mt-8">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={word?.id ?? "end"} initial={{ y: 24, scale: 0.96, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.05 } }} transition={{ type: "spring", stiffness: 320, damping: 30 }}>
              {word ? (
                <WordCard word={word} turned={turned} onTurn={setTurned} box={now.box[word.id]} />
              ) : (
                <div className="flex h-88 flex-col items-center justify-center rounded-xl border border-dashed border-foreground/25 px-6 text-center sm:h-96">
                  <p className="font-heading text-5xl font-semibold tracking-tight text-balance sm:text-6xl">{known} words moved up</p>
                  <p className="mt-4 max-w-md text-pretty text-muted-foreground">
                    {tomorrow === 0 ? "Nothing waits for tomorrow. The first ones come back in two days." : tomorrow === 1 ? "One word comes back tomorrow. The rest can wait." : `${tomorrow} words come back tomorrow. The rest can wait.`}
                  </p>
                  <Button size="lg" className="mt-6" onClick={() => (setHistory([start]), setTurned(false))}>
                    <RotateCcwIcon />
                    Go through them again
                  </Button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-3 h-14">
          {word && !turned ? (
            <Button size="lg" className="h-14 w-full text-base" onClick={() => setTurned(true)}>
              Turn the card
            </Button>
          ) : word ? (
            <div className="grid h-full grid-cols-3 gap-1.5 sm:gap-3">
              {marks.map((mark, i) => {
                const box = next(now.box[word.id], i)
                return (
                  <Button key={mark.name} variant={i === 2 ? "default" : "outline"} className="h-full flex-col gap-0 px-1" onClick={() => answer(i)} onPointerEnter={() => setAim(box)} onPointerLeave={() => setAim(undefined)} onFocus={() => setAim(box)} onBlur={() => setAim(undefined)}>
                    <span className="flex items-center gap-2 text-base">
                      {mark.name}
                      <Kbd className="max-sm:hidden">{i + 1}</Kbd>
                    </span>
                    <span className="text-xs font-normal opacity-75">{mark.note}</span>
                  </Button>
                )
              })}
            </div>
          ) : null}
        </div>

        <h3 className="mt-12 mb-4 text-sm text-muted-foreground">When a word comes back</h3>
        <Boxes slips={slips} last={now.last} from={from} active={aim} />
      </div>
    </section>
  )
}
