"use client"

import * as React from "react"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Tray,
  TrayAction,
  TrayFooter,
  TrayHeader,
  TraySheet,
  TrayTitle,
} from "@/components/ui/tray"
import { cn } from "@/lib/utils"

import { today, type Phase, type Track } from "./data"
import { Diamond, MilestoneMark } from "./milestone"
import { dayLabel, makeScale, views, type Scale, type ViewKey } from "./time"

function PhaseBar({ phase, scale }: { phase: Phase; scale: Scale }) {
  const left = scale.at(phase.from)
  const right = scale.at(phase.to)
  if (right <= 0 || left >= 100) return null

  const from = Math.max(left, 0)
  const width = Math.min(right, 100) - from
  const done = phase.progress === 100
  const planned = phase.progress === 0
  // The filled part is measured on the whole phase, even when the view cuts it.
  const filled = ((left + ((right - left) * phase.progress) / 100 - from) / width) * 100

  return (
    <div
      title={`${phase.name}, ${dayLabel(phase.from)} to ${dayLabel(phase.to)}`}
      style={{ left: `${from}%`, width: `calc(${width}% - 2px)` }}
      className={cn(
        "absolute top-2.5 flex h-6 items-center overflow-hidden rounded-md text-xs",
        left < 0 && "rounded-l-none",
        right > 100 && "rounded-r-none",
        done && "bg-foreground/8 text-muted-foreground",
        planned && "bg-card ring-1 ring-foreground/15 ring-inset",
        !done && !planned && "bg-chart-1/12 font-medium dark:bg-chart-1/20"
      )}
    >
      {!done && !planned ? (
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 bg-chart-1/25 dark:bg-chart-1/40"
          style={{ width: `${Math.min(Math.max(filled, 0), 100)}%` }}
        />
      ) : null}
      <span className="relative z-[11] truncate px-2">
        {phase.name}
        <span className="sr-only">
          {done ? ", done" : planned ? ", not started" : `, ${phase.progress}% done`}
        </span>
      </span>
    </div>
  )
}

export function Timeline({
  tracks,
  onDone,
}: {
  tracks: Track[]
  onDone: (id: string, done: boolean) => void
}) {
  const [view, setView] = React.useState<ViewKey>("plan")
  const scale = makeScale(view)
  const now = scale.at(today)

  // On a small screen, start at today instead of at the first month.
  const sheet = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const box = sheet.current
    if (box) box.scrollLeft = (box.scrollWidth * now) / 100 - box.clientWidth / 4
  }, [now])

  return (
    <Tray className="[--tray-inset:--spacing(4)]">
      <TrayHeader>
        <TrayTitle>
          <h2>Milestones</h2>
        </TrayTitle>
        <TrayAction>
          <Tabs
            value={view}
            onValueChange={(value) => setView(value as ViewKey)}
          >
            <TabsList aria-label="Time shown">
              {Object.entries(views).map(([key, item]) => (
                <TabsTrigger key={key} value={key} className="px-2.5">
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </TrayAction>
      </TrayHeader>

      <TraySheet
        ref={sheet}
        role="region"
        aria-label="Time line"
        tabIndex={0}
        className="overflow-x-auto p-0 focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <div className="relative grid min-w-[68rem] grid-cols-[7.5rem_minmax(0,1fr)] md:grid-cols-[11rem_minmax(0,1fr)]">
          <div className="sticky left-0 z-20 rounded-tl-lg border-r bg-card" />
          <div className="relative h-8 text-xs text-muted-foreground">
            {scale.ticks.map((tick) => (
              <span
                key={tick.at}
                className="absolute top-2 pl-2 whitespace-nowrap"
                style={{ left: `${tick.at}%` }}
              >
                {tick.label}
              </span>
            ))}
          </div>

          {tracks.map((track) => (
            <React.Fragment key={track.id}>
              <div className="sticky left-0 z-20 border-t border-r bg-card px-4 py-2.5">
                <h3 className="truncate leading-6 font-medium">{track.name}</h3>
                <p className="truncate text-xs text-muted-foreground">
                  {track.lead}
                </p>
              </div>
              <div className="relative h-17 overflow-hidden border-t">
                {scale.ticks.map((tick) => (
                  <span
                    key={tick.at}
                    aria-hidden
                    className="absolute inset-y-0 w-px bg-border/60"
                    style={{ left: `${tick.at}%` }}
                  />
                ))}
                {track.phases.map((phase) => (
                  <PhaseBar key={phase.name} phase={phase} scale={scale} />
                ))}
                {track.milestones.map((milestone) => (
                  <MilestoneMark
                    key={milestone.id}
                    milestone={milestone}
                    at={scale.at(milestone.day)}
                    onDone={(done) => onDone(milestone.id, done)}
                  />
                ))}
              </div>
            </React.Fragment>
          ))}

          <div
            aria-hidden
            className="pointer-events-none absolute top-8 right-0 bottom-0 left-[7.5rem] z-10 md:left-[11rem]"
          >
            <div
              className="absolute inset-y-0 w-px bg-brand"
              style={{ left: `${now}%` }}
            >
              <span className="absolute -top-[3px] -left-[3px] size-[7px] rounded-full bg-brand" />
            </div>
          </div>
        </div>
      </TraySheet>

      <TrayFooter className="gap-4">
        <span className="flex items-center gap-1.5">
          <Diamond look="done" /> Done
        </span>
        <span className="flex items-center gap-1.5">
          <Diamond look="next" /> To come
        </span>
        <span className="flex items-center gap-1.5">
          <Diamond look="late" /> Late
        </span>
        <span className="ml-auto flex items-center gap-1.5">
          <span aria-hidden className="h-3 w-px bg-brand" />
          Today, {dayLabel(today)}
        </span>
      </TrayFooter>
    </Tray>
  )
}
