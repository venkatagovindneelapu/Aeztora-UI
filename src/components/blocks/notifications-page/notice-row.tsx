"use client"

import * as React from "react"
import {
  ArchiveIcon,
  ArrowRightIcon,
  CalendarClockIcon,
  CircleCheckIcon,
  FileTextIcon,
  MailIcon,
  MailOpenIcon,
  MessageSquareIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facePhoto } from "@/lib/sample-photos"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"

import { initials, type Kind, type Notice } from "./data"

const icons: Record<Kind, typeof MailIcon> = {
  comment: MessageSquareIcon,
  schedule: CalendarClockIcon,
  file: FileTextIcon,
  task: CircleCheckIcon,
}

export function NoticeRow({
  notice,
  onRead,
  onArchive,
}: {
  notice: Notice
  onRead: (unread: boolean) => void
  onArchive: () => void
}) {
  const Icon = icons[notice.kind]
  const system = notice.who === "Curtain Line"
  const [draft, setDraft] = React.useState("")
  const [replies, setReplies] = React.useState<string[]>([])

  function reply(event: React.FormEvent) {
    event.preventDefault()
    if (!draft.trim()) return
    setReplies([...replies, draft.trim()])
    setDraft("")
    onRead(false)
  }

  return (
    <article
      aria-label={`${notice.unread ? "Unread. " : ""}${notice.who} ${notice.did} ${notice.about}`}
      className="group/notice relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 py-3.5 pr-3 pl-5 text-sm transition-colors hover:bg-muted/50 sm:pr-4"
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-7 left-1.5 size-2 rounded-full bg-brand transition-[scale] duration-200 motion-reduce:transition-none",
          !notice.unread && "scale-0"
        )}
      />
      <Avatar size="lg" shape={system ? "square" : "circle"}>
        <AvatarImage src={facePhoto(notice.who)} alt="" />
        <AvatarFallback className={system ? "bg-foreground text-background" : undefined}>
          {initials(notice.who)}
        </AvatarFallback>
        <AvatarBadge className="-right-1.5! -bottom-1.5! size-5! bg-card text-foreground shadow-control ring-1! ring-foreground/15! [&>svg]:size-3!">
          <Icon />
        </AvatarBadge>
      </Avatar>

      <div className="min-w-0">
        <div className="flex items-start gap-3">
          <p className={cn("min-w-0 flex-1 pt-0.5 leading-5 text-pretty", notice.unread ? "text-foreground" : "text-muted-foreground")}>
            <span className="font-medium text-foreground">{notice.who}</span> {notice.did}{" "}
            <button
              type="button"
              onClick={() => onRead(false)}
              className="rounded-sm text-left font-medium text-foreground underline decoration-foreground/25 underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {notice.about}
            </button>
          </p>
          <div className="relative flex h-6 shrink-0 items-center justify-end pointer-coarse:h-auto pointer-coarse:flex-col pointer-coarse:items-end">
            <time className="text-xs text-muted-foreground tabular-nums transition-opacity group-focus-within/notice:opacity-0 group-hover/notice:opacity-0 pointer-coarse:opacity-100!">
              {notice.time}
            </time>
            <div className="absolute -right-1 flex rounded-lg bg-card p-px opacity-0 shadow-control ring-1 ring-foreground/10 transition-opacity group-focus-within/notice:opacity-100 group-hover/notice:opacity-100 pointer-coarse:static pointer-coarse:bg-transparent pointer-coarse:opacity-100 pointer-coarse:shadow-none pointer-coarse:ring-0">
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={notice.unread ? "Mark as read" : "Mark as unread"}
                onClick={() => onRead(!notice.unread)}
              >
                {notice.unread ? <MailOpenIcon /> : <MailIcon />}
              </Button>
              <Button variant="ghost" size="icon-sm" aria-label="Archive" onClick={onArchive}>
                <ArchiveIcon />
              </Button>
            </div>
          </div>
        </div>

        {notice.moved ? (
          <p className="mt-2 inline-flex max-w-full items-center gap-2 rounded-lg border bg-card px-2.5 py-1 tabular-nums shadow-control">
            <del className="text-muted-foreground decoration-foreground/40">{notice.moved[0]}</del>
            <ArrowRightIcon aria-label="now" className="size-3.5 text-muted-foreground" />
            <span className="font-medium">{notice.moved[1]}</span>
          </p>
        ) : null}

        {notice.file ? (
          <p className="mt-2 flex w-fit max-w-full items-center gap-2.5 rounded-lg border bg-card py-1.5 pr-3 pl-2 shadow-control">
            <span className="grid h-8 w-6.5 shrink-0 place-items-center rounded-xs border bg-muted">
              <FileTextIcon className="size-3.5" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-medium">{notice.file.name}</span>
              <span className="text-xs text-muted-foreground tabular-nums">{notice.file.size}</span>
            </span>
          </p>
        ) : null}

        {notice.quote ? (
          <blockquote className="mt-2 max-w-prose rounded-lg rounded-tl-sm bg-muted px-3 py-2 leading-relaxed text-pretty">
            {notice.quote}
          </blockquote>
        ) : null}
        {replies.map((text, index) => (
          <p
            key={index}
            className="mt-1.5 ml-auto w-fit max-w-[85%] animate-in rounded-lg rounded-br-sm bg-primary px-3 py-2 text-primary-foreground duration-200 fade-in-0 motion-safe:slide-in-from-bottom-1"
          >
            {text}
          </p>
        ))}
        {notice.mention ? (
          <form onSubmit={reply} className="mt-2">
            <InputGroup className="bg-card">
              <InputGroupInput
                aria-label={`Reply to ${notice.who}`}
                placeholder={`Reply to ${notice.who.split(" ")[0]}`}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton type="submit" size="xs" disabled={!draft.trim()}>
                  Send
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </form>
        ) : null}
      </div>
    </article>
  )
}
