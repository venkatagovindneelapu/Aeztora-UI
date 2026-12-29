"use client"

import { BookmarkIcon } from "lucide-react"

import { Toggle } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"

import { people, stamp, type Line } from "./transcript"

export function SpokenLine({
  line,
  time,
  onSeek,
  kept,
  onKeep,
}: {
  line: Line
  time: number
  onSeek: (time: number) => void
  kept: boolean
  onKeep: (kept: boolean) => void
}) {
  return (
    <li
      className={cn(
        "grid grid-cols-[3rem_1fr_auto] gap-x-2 rounded-md py-2 pr-1.5 pl-2",
        kept && "bg-muted/70"
      )}
    >
      <button
        type="button"
        onClick={() => onSeek(line.start)}
        aria-label={`Go to ${stamp(line.start)}`}
        className="self-start rounded-sm py-1 text-left text-xs text-muted-foreground tabular-nums outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {stamp(line.start)}
      </button>
      <div className="min-w-0">
        <p className="text-[0.8rem] leading-6 text-muted-foreground">
          {people[line.speaker].name}
        </p>
        {/* Words take a click for the mouse. The keyboard uses the time on the left and the arrow keys on the wave. */}
        <p
          className="text-[0.95rem] leading-relaxed"
          onClick={(event) => {
            const start = (event.target as HTMLElement).dataset.start
            if (start) onSeek(Number(start))
          }}
        >
          {line.words.map((word, i) => {
            const spoken = time >= word.start
            const now = spoken && time < (line.words[i + 1]?.start ?? word.end)
            return (
              <span key={word.start}>
                <span
                  data-start={word.start}
                  className={cn(
                    "-mx-px cursor-pointer rounded-xs px-px hover:bg-foreground/10",
                    now && "bg-brand text-brand-foreground hover:bg-brand"
                  )}
                >
                  {word.text}
                </span>{" "}
              </span>
            )
          })}
        </p>
      </div>
      <Toggle
        size="icon-sm"
        pressed={kept}
        onPressedChange={onKeep}
        aria-label={kept ? "Drop this quote" : "Keep this quote"}
        className="aria-pressed:bg-transparent"
      >
        <BookmarkIcon className={cn(kept && "fill-current")} />
      </Toggle>
    </li>
  )
}
