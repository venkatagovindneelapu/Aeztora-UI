"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

import { useReducedMotion } from "@/hooks/use-reduced-motion"

type StreamOptions = {
  /** True while more text may still come. The last word is held back until it is complete. */
  streaming?: boolean
  /** Words per second. When a lot of text is waiting it speeds up by itself. */
  pace?: number
  /** Also write out the text that is there on the first drawing. Without it, that part shows at once. */
  fromStart?: boolean
}

/** Where the next word ends, or undefined when there is no whole word yet. */
function nextStop(text: string, from: number, streaming: boolean) {
  const word = /\s*\S+\s/y
  word.lastIndex = from
  if (word.test(text)) return word.lastIndex
  return streaming ? undefined : text.length
}

/**
 * Turns text that comes in jumps into text that flows. Returns the part to show now,
 * so you can hand it to any Markdown renderer.
 */
function useStreamedText(
  text: string,
  { streaming = false, pace = 24, fromStart = false }: StreamOptions = {}
) {
  const calm = useReducedMotion()
  const [last, setLast] = React.useState(text)
  const [start, setStart] = React.useState(fromStart ? 0 : text.length)
  const [shown, setShown] = React.useState(start)

  if (text !== last) {
    setLast(text)
    // Other text than before is a new answer, so begin again.
    if (!text.startsWith(last)) {
      setStart(0)
      setShown(0)
    }
  }

  const end = calm ? text.length : Math.min(shown, text.length)
  const waiting = nextStop(text, end, streaming) !== undefined && end < text.length

  const step = React.useEffectEvent(() => {
    let at = end
    const words = text.slice(end).split(/\s+/).length
    // Never fall more than about a second behind.
    for (let i = Math.max(1, Math.ceil(words / pace)); i > 0; i--)
      at = nextStop(text, at, streaming) ?? at
    setShown(at)
  })

  React.useEffect(() => {
    if (!waiting) return
    const timer = setInterval(step, 1000 / pace)
    return () => clearInterval(timer)
  }, [waiting, pace])

  return {
    /** The part of the text to show now. */
    visible: text.slice(0, end),
    /** Words are coming out right now. */
    writing: waiting,
    /** Everything has been shown and nothing more will come. */
    settled: !streaming && end === text.length,
    /** Characters that were there from the beginning. */
    start,
  }
}

/** The flat block at the end of the text. Solid while words come, blinking while it waits. */
function StreamCaret({
  className,
  writing = false,
  ...props
}: React.ComponentProps<"span"> & {
  /** Keeps the block solid. */
  writing?: boolean
}) {
  return (
    <span
      aria-hidden
      data-slot="stream-caret"
      className={cn(
        "ml-0.5 inline-block h-[1em] w-[0.5em] translate-y-[0.15em] bg-brand",
        !writing && "animate-caret-blink motion-reduce:animate-none",
        className
      )}
      {...props}
    />
  )
}

/** This many of the newest words keep their own element. Older ones join the plain text. */
const FRESH = 24

/** Text from an assistant that arrives word by word at a steady pace. Line breaks are kept. */
function StreamText({
  text,
  streaming = false,
  pace,
  fromStart,
  caret = true,
  onSettled,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> &
  StreamOptions & {
    /** Everything received so far. Let it grow as chunks come in. */
    text: string
    /** Show the block at the end while the answer is being written. */
    caret?: boolean
    /** Called once when the last word is on the page. */
    onSettled?: () => void
  }) {
  const { visible, writing, settled, start } = useStreamedText(text, {
    streaming,
    pace,
    fromStart,
  })
  const tell = React.useEffectEvent(() => onSettled?.())

  React.useEffect(() => {
    if (settled) tell()
  }, [settled])

  const words = visible.slice(start).match(/\s*\S+\s?/g) ?? []
  const old = Math.max(0, words.length - FRESH)

  return (
    <div
      data-slot="stream-text"
      data-settled={settled ? "" : undefined}
      aria-live="polite"
      aria-busy={!settled}
      className={cn("text-sm/relaxed wrap-break-word whitespace-pre-wrap", className)}
      {...props}
    >
      {visible.slice(0, start) + words.slice(0, old).join("")}
      {words.slice(old).map((word, index) => (
        <span
          key={old + index}
          className="animate-in duration-300 fade-in-40 motion-reduce:animate-none"
        >
          {word}
        </span>
      ))}
      {caret && !settled ? <StreamCaret writing={writing} /> : null}
    </div>
  )
}

export { StreamCaret, StreamText, useStreamedText }
