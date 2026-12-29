"use client"

import * as React from "react"
import { BookmarkIcon, PauseIcon, PlayIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"

import { toWords } from "./data"

/** Marks every searched word in a piece of text. */
export function Marked({ text, words }: { text: string; words: string }) {
  const wanted = toWords(words)
  if (!wanted.length) return text
  const safe = wanted.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  return text.split(new RegExp(`(${safe.join("|")})`, "gi")).map((part, index) =>
    index % 2 ? (
      <mark key={index} className="rounded-xs bg-brand/15 px-0.5 text-inherit dark:bg-brand/35">
        {part}
      </mark>
    ) : (
      part
    )
  )
}

export function SaveButton({
  title,
  saved,
  onSave,
  className,
}: {
  title: string
  saved: boolean
  onSave: () => void
  className?: string
}) {
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-pressed={saved}
      aria-label={`Save ${title}`}
      onClick={onSave}
      className={cn("text-muted-foreground aria-pressed:text-foreground", className)}
    >
      <BookmarkIcon className={saved ? "fill-current" : undefined} />
    </Button>
  )
}

const BARS = 56
const time = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`

/** A player without sound: it shows how one behaves. Give it an audio element to make it real. */
export function Tape({ title, seconds }: { title: string; seconds: number }) {
  const [playing, setPlaying] = React.useState(false)
  const [at, setAt] = React.useState(0)

  React.useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setAt((now) => (now + 1 >= seconds ? 0 : now + 1)), 1000)
    return () => clearInterval(timer)
  }, [playing, seconds])

  return (
    <div className="flex items-center gap-3">
      <Button
        size="icon"
        aria-label={`${playing ? "Pause" : "Play"} ${title}`}
        onClick={() => setPlaying(!playing)}
        className="rounded-full"
      >
        {playing ? <PauseIcon className="fill-current" /> : <PlayIcon className="translate-x-px fill-current" />}
      </Button>
      <div className="relative h-9 min-w-0 flex-1">
        <div aria-hidden className="flex h-full items-center gap-[2px]">
          {Array.from({ length: BARS }, (_, index) => {
            const wave = Math.abs(Math.sin(index * 0.71 + seconds) * Math.cos(index * 0.23 + seconds / 7))
            return (
              <span
                key={index}
                style={{ height: `${Math.round(14 + wave * 86)}%` }}
                className={cn(
                  "min-w-px flex-1 rounded-full",
                  at > 0 && index / BARS <= at / seconds ? "bg-brand" : "bg-foreground/35"
                )}
              />
            )
          })}
        </div>
        <input
          type="range"
          aria-label={`Place in ${title}`}
          aria-valuetext={`${time(at)} of ${time(seconds)}`}
          min={0}
          max={seconds - 1}
          value={at}
          onChange={(event) => setAt(Number(event.target.value))}
          className="peer absolute inset-0 size-full cursor-pointer opacity-0"
        />
        <span aria-hidden className="pointer-events-none absolute -inset-1 rounded-md ring-ring/50 peer-focus-visible:ring-3" />
      </div>
      <span className="w-24 shrink-0 text-right whitespace-nowrap font-mono text-xs text-muted-foreground tabular-nums">
        {time(at)} / {time(seconds)}
      </span>
    </div>
  )
}
