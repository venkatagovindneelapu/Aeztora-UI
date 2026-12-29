"use client"

import * as React from "react"
import { AtSignIcon, CalendarIcon, CheckCheckIcon, MessageSquareIcon, SquareKanbanIcon } from "lucide-react"

import { AnimatedList, AnimatedListItem } from "@/components/ui/animated-list"
import { AvatarBadge } from "@/components/ui/avatar"
import { BentoContent, BentoMedia, BentoText, BentoTitle } from "@/components/ui/bento-grid"
import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { cn } from "@/lib/utils"

import { people, you, type Note } from "./data"
import { Person } from "./person"

const icons = {
  mention: AtSignIcon,
  comment: MessageSquareIcon,
  board: SquareKanbanIcon,
  date: CalendarIcon,
}

export function Inbox({ notes, read }: { notes: Note[]; read: (id?: number) => void }) {
  const [filter, setFilter] = React.useState("all")
  const unread = notes.filter((note) => note.unread).length
  const shown = filter === "all" ? notes : notes.filter((note) => note.unread)

  return (
    <>
      <BentoContent>
        <BentoTitle>One inbox, no surprises</BentoTitle>
        <BentoText>Everything you do on this table lands here.</BentoText>
      </BentoContent>
      <BentoMedia className="overflow-clip">
        <div className="flex items-center justify-between gap-2 border-b px-3 py-2.5">
          <SegmentedControl
            size="sm"
            aria-label="Show"
            value={filter}
            onValueChange={(value) => setFilter(String(value))}
          >
            <SegmentedControlItem value="all">All</SegmentedControlItem>
            <SegmentedControlItem value="unread">
              Unread <NumberTicker value={unread} className="text-xs text-muted-foreground" />
            </SegmentedControlItem>
          </SegmentedControl>
          <Button variant="ghost" size="sm" disabled={unread === 0} onClick={() => read()}>
            <CheckCheckIcon data-icon="inline-start" />
            Read all
          </Button>
        </div>
        <AnimatedList key={filter} max={10} className="my-0 [--list-gap:0px] [&>li:last-child>[data-slot=animated-list-item-content]]:border-b-0" aria-label="Notifications, newest first">
          {shown.map((note) => {
            const Icon = icons[note.kind]
            return (
              <AnimatedListItem key={note.id} className="border-b">
                <button
                  type="button"
                  onClick={() => read(note.id)}
                  className="flex w-full gap-3 px-4 py-3 text-left outline-none transition-colors hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset motion-reduce:transition-none"
                >
                  <Person id={note.who} size="default">
                    <AvatarBadge className="-right-1.5 -bottom-1 size-4! bg-card text-foreground ring-1! ring-foreground/15! [&>svg]:block! [&>svg]:size-2.5!">
                      <Icon aria-hidden />
                    </AvatarBadge>
                  </Person>
                  <span className={cn("min-w-0 flex-1", !note.unread && "text-muted-foreground")}>
                    <span className="block truncate">
                      <span className="font-medium text-foreground">
                        {note.who === you ? "You" : people[note.who].name}
                      </span>{" "}
                      {note.text}
                    </span>
                    <span className="block truncate font-medium">{note.target}</span>
                  </span>
                  <span className="flex flex-col items-end gap-2 text-xs text-muted-foreground">
                    {note.time}
                    {note.unread ? (
                      <span className="size-2 rounded-full bg-brand">
                        <span className="sr-only">Unread</span>
                      </span>
                    ) : null}
                  </span>
                </button>
              </AnimatedListItem>
            )
          })}
        </AnimatedList>
        {shown.length === 0 ? (
          <p className="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-center text-muted-foreground">
            <CheckCheckIcon aria-hidden className="size-5" />
            You have read everything.
          </p>
        ) : null}
      </BentoMedia>
    </>
  )
}
