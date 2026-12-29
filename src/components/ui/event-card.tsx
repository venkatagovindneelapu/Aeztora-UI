"use client"

import * as React from "react"
import { CheckIcon, MapPinIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

type EventReply = "going" | "maybe" | "no"
type EventGuest = { name: string; photo?: string }

type EventCardProps = Omit<React.ComponentProps<"article">, "title"> & {
  title: string
  /** Day and time in the time of the place, such as `2027-05-14T18:30`. */
  date: string
  /** When it ends, in the same form. */
  until?: string
  place?: React.ReactNode
  /** A picture above the card. Not shown in a row. */
  image?: React.ReactNode
  /** A few of the people who are coming. The first four show. */
  guests?: EventGuest[]
  /** How many are coming, without the visitor. */
  going?: number
  /** How many fit. The card says when the last places go. */
  capacity?: number
  /** The visitor, so they appear among the guests after saying yes. */
  me?: EventGuest
  /** The answer of the visitor. Use with `onReplyChange`. */
  reply?: EventReply | null
  /** The answer at the start. */
  defaultReply?: EventReply | null
  /** Called when the visitor answers. */
  onReplyChange?: (reply: EventReply) => void
  /** A card, or one row of a programme. */
  variant?: "default" | "row"
  /** Language of the dates. */
  locale?: string
}

/** An event with a calendar page, a place, the guests and an answer. */
function EventCard({
  title,
  date,
  until,
  place,
  image,
  guests = [],
  going = guests.length,
  capacity,
  me = { name: "You" },
  reply: replyProp,
  defaultReply = null,
  onReplyChange,
  variant = "default",
  locale = "en-US",
  className,
  ...props
}: EventCardProps) {
  const [inner, setInner] = React.useState<EventReply | null>(defaultReply)
  const reply = replyProp === undefined ? inner : replyProp
  const yes = reply === "going"
  const row = variant === "row"
  const total = going + Number(yes)
  const left = capacity === undefined ? undefined : capacity - total
  const full = left !== undefined && left <= 0 && !yes
  const shown = yes ? [me, ...guests.slice(0, 3)] : guests.slice(0, 4)

  // The text has no time zone, so it is read and written as one fixed zone and never shifts.
  const part = (value: string, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(new Date(`${value}Z`))
  const time = (value: string) => part(value, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
  const answer = (next: EventReply) => {
    setInner(next)
    onReplyChange?.(next)
  }

  const page = (
    <time
      dateTime={date}
      data-slot="event-card-date"
      className={cn("relative flex w-14 shrink-0 flex-col self-start rounded-lg bg-background text-center shadow-control ring-1 ring-foreground/15", row && "w-12")}
    >
      <span className={cn("rounded-t-[inherit] py-1 text-xs leading-none font-medium transition-colors duration-200", yes ? "bg-success text-background" : "bg-primary text-primary-foreground")}>
        {part(date, { month: "short" })}
      </span>
      <span className={cn("pt-1 font-heading leading-none font-semibold tracking-tight tabular-nums", row ? "text-xl" : "text-2xl")}>{part(date, { day: "numeric" })}</span>
      <span className="pt-0.5 pb-1 text-xs text-muted-foreground">{part(date, { weekday: "short" })}</span>
      <span aria-hidden className={cn("absolute -right-1.5 -bottom-1.5 flex size-5 items-center justify-center rounded-full bg-success text-background ring-2 ring-card transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.6,1)] motion-reduce:transition-none", !yes && "scale-0")}>
        <CheckIcon className="size-3" strokeWidth={3} />
      </span>
    </time>
  )
  const facts = (
    <div className="min-w-0 flex-1">
      <h3 className={cn("font-heading font-semibold text-balance", row ? "" : "text-lg leading-6 tracking-tight")}>{title}</h3>
      <p className="mt-0.5 flex min-w-0 flex-wrap gap-x-3 text-muted-foreground">
        <span className="tabular-nums">{time(date)}{until ? ` to ${time(until)}` : ""}</span>
        {place ? (
          <span className="flex min-w-0 items-center gap-1">
            <MapPinIcon className="size-3.5 shrink-0" />
            <span className="truncate">{place}</span>
          </span>
        ) : null}
      </p>
    </div>
  )

  if (row) {
    return (
      <article data-slot="event-card" data-variant="row" className={cn("flex w-full items-center gap-3.5 text-sm", className)} {...props}>
        {page}
        {facts}
        <Button size="sm" variant={yes || full ? "outline" : "default"} aria-pressed={yes} disabled={full} onClick={() => answer(yes ? "no" : "going")} className="w-18">
          {full ? "Full" : yes ? "Going" : "Join"}
        </Button>
      </article>
    )
  }

  return (
    <article
      data-slot="event-card"
      data-reply={reply ?? undefined}
      className={cn("w-full max-w-sm overflow-hidden rounded-xl bg-card text-sm text-card-foreground shadow-raised ring-1 ring-foreground/10", className)}
      {...props}
    >
      {image ? <div className="h-32 bg-muted *:[img]:size-full *:[img]:object-cover">{image}</div> : null}
      <div className="flex gap-3.5 p-4">
        {page}
        {facts}
      </div>
      <div className="flex min-h-8 items-center gap-2.5 px-4">
        {shown.length ? (
          <AvatarGroup className="[--avatar-surface:var(--card)]">
            {shown.map((guest) => (
              <Avatar key={guest.name} size="sm" className="animate-in fade-in-0 zoom-in-75 motion-reduce:animate-none">
                <AvatarImage src={guest.photo} alt={guest.name} />
                <AvatarFallback>{guest.name[0]}</AvatarFallback>
              </Avatar>
            ))}
            {total > shown.length ? <AvatarGroupCount>+{total - shown.length}</AvatarGroupCount> : null}
          </AvatarGroup>
        ) : null}
        <p aria-live="polite" className="text-muted-foreground tabular-nums">
          {total} going{left === undefined ? "" : left <= 0 ? ", full" : left <= 10 ? `, ${left} ${left === 1 ? "place" : "places"} left` : ""}
        </p>
      </div>
      <div className="p-4">
        <SegmentedControl fullWidth size="lg" aria-label={`Your answer to ${title}`} value={reply} onValueChange={(next) => answer(next as EventReply)}>
          <SegmentedControlItem value="going" disabled={full}>Going</SegmentedControlItem>
          <SegmentedControlItem value="maybe">Maybe</SegmentedControlItem>
          <SegmentedControlItem value="no">Can&apos;t go</SegmentedControlItem>
        </SegmentedControl>
      </div>
    </article>
  )
}

export { EventCard, type EventCardProps, type EventGuest, type EventReply }
