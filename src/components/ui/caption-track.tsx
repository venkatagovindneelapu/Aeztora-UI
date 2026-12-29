"use client"

import * as React from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

type CaptionCue = {
  /** Second at which the line starts. */
  from: number
  /** Second at which it ends. */
  to: number
  text: string
  speaker?: string
}

type TrackValue = { cues: CaptionCue[]; time: number; now: number; onSeek?: (seconds: number) => void }
const TrackContext = React.createContext<TrackValue | null>(null)

function useTrack() {
  const context = React.useContext(TrackContext)
  if (!context) throw new Error("Put this part inside a CaptionTrack.")
  return context
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`

/** Longer words take longer to say. That is close enough when the file has times for lines only. */
function wordsOf(cue: CaptionCue) {
  const words = cue.text.split(" ")
  const all = words.reduce((sum, word) => sum + word.length + 2, 0)
  let passed = 0
  return words.map((word) => {
    const from = cue.from + (passed / all) * (cue.to - cue.from)
    passed += word.length + 2
    return { word, from, to: cue.from + (passed / all) * (cue.to - cue.from) }
  })
}

/** Knows the lines and the time. Put a CaptionLine, a CaptionTranscript or both inside. */
function CaptionTrack({
  cues,
  time,
  onSeek,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  /** The lines, in order. */
  cues: CaptionCue[]
  /** Second that plays now, from your player. */
  time: number
  /** Called with a second when someone clicks a line. Set your player to it. */
  onSeek?: (seconds: number) => void
}) {
  const now = cues.findLastIndex((cue) => time >= cue.from)
  return (
    <TrackContext.Provider value={{ cues, time, now, onSeek }}>
      <div data-slot="caption-track" className={cn("w-full min-w-0", className)} {...props} />
    </TrackContext.Provider>
  )
}

/** Words that were said are bright, the word being said has a line under it. */
function Words({ cue, time, mark }: { cue: CaptionCue; time: number; mark?: string }) {
  const calm = useReducedMotion()
  return wordsOf(cue).map(({ word, from, to }, at) => {
    const active = time >= from && time < to
    return (
      <React.Fragment key={at}>
        <span className={cn("relative inline-block transition-colors duration-150", time >= from ? "text-foreground" : "text-muted-foreground")}>
          {word}
          {active && mark ? (
            <motion.span aria-hidden layoutId={calm ? undefined : mark} transition={{ duration: 0.16, ease: "easeOut" }} className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-brand" />
          ) : null}
        </span>{" "}
      </React.Fragment>
    )
  })
}

/** The line that is spoken now, for on top of or under a picture. It keeps its height, so nothing jumps between lines. */
function CaptionLine({ className, ...props }: Omit<React.ComponentProps<"p">, "children">) {
  const { cues, time, now } = useTrack()
  const id = React.useId()
  const cue = cues[now]
  const quiet = !cue || time >= cue.to
  return (
    <p
      data-slot="caption-line"
      data-quiet={quiet ? "" : undefined}
      className={cn("min-h-[2lh] content-center text-center font-heading text-lg leading-7 font-medium text-balance transition-opacity duration-200 data-quiet:opacity-0", className)}
      {...props}
    >
      {cue ? <Words key={now} cue={cue} time={time} mark={`${id}-${now}`} /> : null}
    </p>
  )
}

/** Every line with its time. It scrolls along by itself, and waits a few seconds after someone scrolls by hand. */
function CaptionTranscript({ className, ...props }: Omit<React.ComponentProps<"ol">, "children">) {
  const { cues, time, now, onSeek } = useTrack()
  const calm = useReducedMotion()
  const list = React.useRef<HTMLOListElement>(null)
  const touched = React.useRef(-Infinity)

  React.useEffect(() => {
    const box = list.current
    const line = box?.children[now] as HTMLElement | undefined
    if (!box || !line || performance.now() - touched.current < 4000) return
    box.scrollTo({ top: line.offsetTop - box.clientHeight / 2 + line.clientHeight / 2, behavior: calm ? "instant" : "smooth" })
  }, [now, calm])

  const touch = () => {
    touched.current = performance.now()
  }

  return (
    <ol
      ref={list}
      data-slot="caption-transcript"
      onWheel={touch}
      onTouchMove={touch}
      className={cn("relative max-h-56 overflow-y-auto overscroll-contain", className)}
      {...props}
    >
      {cues.map((cue, at) => {
        const newSpeaker = cue.speaker && cue.speaker !== cues[at - 1]?.speaker
        return (
          <li key={cue.from}>
            {newSpeaker ? <p className="px-3 pt-3 pb-0.5 text-xs font-medium">{cue.speaker}</p> : null}
            <button
              type="button"
              aria-current={at === now ? "true" : undefined}
              onClick={() => {
                touched.current = -Infinity
                onSeek?.(cue.from)
              }}
              className="grid w-full grid-cols-[2.25rem_1fr] gap-2 border-l-2 border-transparent px-3 py-1.5 text-left text-sm leading-5 text-muted-foreground outline-none transition-colors hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:ring-inset aria-[current]:border-brand aria-[current]:bg-muted/60"
            >
              <span className="font-mono text-xs leading-5 text-muted-foreground tabular-nums">{clock(cue.from)}</span>
              <span className="text-pretty">{at === now ? <Words cue={cue} time={time} /> : cue.text}</span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}

export { CaptionLine, CaptionTrack, CaptionTranscript, type CaptionCue }
