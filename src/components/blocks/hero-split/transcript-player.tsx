"use client"

import * as React from "react"
import { PauseIcon, PlayIcon, Undo2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import {
  Tray,
  TrayAction,
  TrayDescription,
  TrayFooter,
  TrayHeader,
  TraySheet,
  TrayTitle,
} from "@/components/ui/tray"

import { SpokenLine } from "./spoken-line"
import { length, lines, people, recording, stamp } from "./transcript"
import { useTape } from "./use-tape"
import { Waveform } from "./waveform"

const speeds = [1, 1.5, 2]

export function TranscriptPlayer() {
  const tape = useTape(lines[1].words[9].start)
  const [kept, setKept] = React.useState<string[]>(["t4"])
  const quotes = lines.filter((line) => kept.includes(line.id))

  return (
    <Tray className="shadow-floating">
      <TrayHeader>
        <TrayTitle>{recording.title}</TrayTitle>
        <TrayDescription className="ml-auto max-sm:hidden">
          {recording.meta}
        </TrayDescription>
      </TrayHeader>

      <TraySheet className="p-0">
        <div className="flex items-center gap-3 border-b p-3">
          <Button
            size="icon-lg"
            className="rounded-full"
            aria-label={tape.playing ? "Pause" : "Play"}
            onClick={tape.toggle}
          >
            {tape.playing ? (
              <PauseIcon className="fill-current" />
            ) : (
              <PlayIcon className="translate-x-px fill-current" />
            )}
          </Button>
          <Waveform time={tape.time} onSeek={tape.seek} />
          <span className="w-10 shrink-0 text-right text-xs text-muted-foreground tabular-nums">
            {stamp(tape.time)}
          </span>
        </div>
        <ol className="grid gap-0.5 p-1.5">
          {lines.map((line) => (
            <SpokenLine
              key={line.id}
              line={line}
              time={tape.time}
              onSeek={tape.seek}
              kept={kept.includes(line.id)}
              onKeep={(on) =>
                setKept((all) =>
                  on ? [...all, line.id] : all.filter((id) => id !== line.id)
                )
              }
            />
          ))}
        </ol>
      </TraySheet>

      <TrayFooter className="min-h-9">
        <span className="tabular-nums">
          {kept.length === 1 ? "1 quote kept" : `${kept.length} quotes kept`}
        </span>
        <TrayAction>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => tape.seek(tape.time - 5)}
            disabled={tape.time === 0}
          >
            <Undo2Icon data-icon="inline-start" />5 s
          </Button>
          <Button
            variant="ghost"
            size="xs"
            className="w-9 tabular-nums"
            aria-label={`Speed: ${tape.speed} times. Change`}
            onClick={() =>
              tape.setSpeed(speeds[(speeds.indexOf(tape.speed) + 1) % speeds.length])
            }
          >
            {tape.speed}×
          </Button>
          <CopyButton
            size="xs"
            variant="outline"
            disabled={!quotes.length}
            value={() =>
              quotes
                .map(
                  (line) =>
                    `“${line.text}”\n${people[line.speaker].name}, ${stamp(line.start)} of ${stamp(length)}`
                )
                .join("\n\n")
            }
          >
            Copy quotes
          </CopyButton>
        </TrayAction>
      </TrayFooter>
    </Tray>
  )
}
