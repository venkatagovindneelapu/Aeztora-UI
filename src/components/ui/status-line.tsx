"use client"

import * as React from "react"
import { Popover } from "@base-ui/react/popover"
import { ArrowUpRightIcon, ChevronUpIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type ServiceState = "ok" | "slow" | "down" | "planned"
type StatusService = {
  name: string
  state: ServiceState
  /** A word or two about it, such as `99.98%` or `since 09:14`. */
  note?: string
}

const states: Record<ServiceState, { rank: number; word: string; fill: string; text: string }> = {
  ok: { rank: 0, word: "Working", fill: "bg-success", text: "text-success" },
  planned: { rank: 1, word: "Maintenance", fill: "bg-brand", text: "text-brand" },
  slow: { rank: 2, word: "Slow", fill: "bg-warning", text: "text-warning" },
  down: { rank: 3, word: "Down", fill: "bg-destructive", text: "text-destructive" },
}

/** Writes the headline from the services that have something to say. */
function headlineFor(services: StatusService[]) {
  const worst = services.reduce<ServiceState>(
    (now, one) => (states[one.state].rank > states[now].rank ? one.state : now),
    "ok"
  )
  const hit = services.filter((one) => one.state === worst)
  const who = hit.length === 1 ? hit[0].name : `${hit.length} services`
  const headline = {
    ok: "All systems working",
    planned: `In maintenance: ${who}`,
    slow: `Slow right now: ${who}`,
    down: `Down right now: ${who}`,
  }[worst]
  return { worst, headline }
}

/** One line of status. The dot, the ticks and the words all come from `services`. */
function StatusLine({
  services,
  headline,
  incident,
  href,
  linkLabel = "Status page",
  side = "top",
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & {
  services: StatusService[]
  /** Your own headline. Without it the worst service writes one. */
  headline?: string
  /** A few words about the last incident, such as `Last incident 12 days ago`. */
  incident?: string
  /** Address of the full status page. */
  href?: string
  linkLabel?: string
  /** Where the list opens. */
  side?: "top" | "bottom"
}) {
  const { worst, headline: written } = headlineFor(services)

  return (
    <Popover.Root>
      <Popover.Trigger
        data-slot="status-line"
        data-state={worst}
        className={cn(
          "group/status inline-flex min-h-8 max-w-full items-center gap-2.5 rounded-lg px-2 py-1 text-left text-sm outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 data-popup-open:bg-muted",
          className
        )}
        {...props}
      >
        <span aria-hidden className="relative flex size-2 shrink-0">
          <span className={cn("absolute inset-0 rounded-full opacity-60 motion-safe:animate-ping [animation-duration:2.4s]", states[worst].fill)} />
          <span className={cn("relative size-2 rounded-full", states[worst].fill)} />
        </span>
        <span className="min-w-0 truncate font-medium">{headline ?? written}</span>
        <span aria-hidden className="flex h-3.5 shrink-0 items-end gap-0.5">
          {services.map((one, index) => (
            <span
              key={one.name}
              style={{ transitionDelay: `${index * 25}ms` }}
              className={cn(
                "h-full w-0.75 origin-bottom scale-y-60 transition-transform duration-200 group-hover/status:scale-y-100 group-data-popup-open/status:scale-y-100 motion-reduce:transition-none",
                states[one.state].fill,
                one.state !== "ok" && "scale-y-100"
              )}
            />
          ))}
        </span>
        {incident ? <span className="hidden min-w-0 shrink-9999 truncate text-muted-foreground sm:inline">{incident}</span> : null}
        <ChevronUpIcon
          aria-hidden
          className={cn(
            "size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none",
            side === "top" ? "group-data-popup-open/status:rotate-180" : "rotate-180 group-data-popup-open/status:rotate-0"
          )}
        />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side={side} align="start" sideOffset={6} collisionPadding={8} className="isolate z-50">
          <Popover.Popup
            data-slot="status-line-panel"
            className="w-76 max-w-(--available-width) origin-(--transform-origin) rounded-xl bg-muted p-1 text-sm shadow-floating ring-1 ring-foreground/10 outline-none duration-150 data-open:animate-in data-open:fade-in-0 motion-safe:data-open:zoom-in-97 data-closed:animate-out data-closed:fade-out-0"
          >
            <Popover.Title className="sr-only">{headline ?? written}</Popover.Title>
            <ul className="divide-y overflow-hidden rounded-lg bg-card ring-1 ring-foreground/10">
              {services.map((one) => (
                <li key={one.name} className="flex h-9 items-center gap-2.5 px-3">
                  <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", states[one.state].fill)} />
                  <span className="min-w-0 flex-1 truncate">{one.name}</span>
                  {one.note ? <span className="text-xs text-muted-foreground tabular-nums">{one.note}</span> : null}
                  <span className={cn("w-20 text-right text-xs font-medium", one.state === "ok" ? "text-muted-foreground" : states[one.state].text)}>
                    {states[one.state].word}
                  </span>
                </li>
              ))}
            </ul>
            {incident || href ? (
              <div className="flex min-h-8 items-center justify-between gap-3 px-3 pt-1 text-xs text-muted-foreground">
                <span className="truncate">{incident}</span>
                {href ? (
                  <a href={href} className="inline-flex h-7 shrink-0 items-center gap-1 rounded-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
                    {linkLabel}
                    <ArrowUpRightIcon aria-hidden className="size-3.5" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}

export { StatusLine, type ServiceState, type StatusService }
