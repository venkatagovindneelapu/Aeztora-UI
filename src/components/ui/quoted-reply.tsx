"use client"

import * as React from "react"
import { XIcon } from "lucide-react"
import { cn } from "@/lib/utils"

/* A person keeps the same line colour everywhere in the chat. */
const LINES = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
]

function lineOf(name: string) {
  let sum = 0
  for (const char of name) sum = (sum * 31 + char.charCodeAt(0)) % 9973
  return LINES[sum % LINES.length]
}

/**
 * Scrolls the list a message stands in, and only that list, then marks the message for a moment.
 * Give it the element or its id.
 */
function jumpToMessage(target: HTMLElement | string) {
  const node =
    typeof target === "string" ? document.getElementById(target) : target
  if (!node) return
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  let list = node.parentElement
  while (
    list &&
    !(
      list.scrollHeight > list.clientHeight + 1 &&
      /auto|scroll/.test(getComputedStyle(list).overflowY)
    )
  )
    list = list.parentElement
  if (list && list !== document.documentElement) {
    const offset =
      node.getBoundingClientRect().top - list.getBoundingClientRect().top
    list.scrollTo({
      top: list.scrollTop + offset - (list.clientHeight - node.offsetHeight) / 2,
      behavior: calm ? "auto" : "smooth",
    })
  } else {
    node.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" })
  }
  const wash = "color-mix(in oklab, var(--brand) 24%, transparent)"
  node.animate(
    [
      { backgroundColor: "transparent", boxShadow: "0 0 0 8px transparent" },
      { backgroundColor: wash, boxShadow: `0 0 0 8px ${wash}`, offset: 0.2 },
      { backgroundColor: wash, boxShadow: `0 0 0 8px ${wash}`, offset: 0.55 },
      { backgroundColor: "transparent", boxShadow: "0 0 0 8px transparent" },
    ],
    { duration: 1700, easing: "ease-out" }
  )
}

/**
 * The message someone answers. It takes its colours from the text around it, so it works inside a light or a dark bubble.
 */
function QuotedReply({
  author,
  jumpTo,
  onJump,
  onDismiss,
  media,
  label,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Who wrote the original. */
  author: string
  /** Id of the original message. The quote becomes a button that scrolls to it. */
  jumpTo?: string
  /** Called when the quote is pressed. Use it to load older messages first. */
  onJump?: () => void
  /** Shows a button that stops the reply. For the strip above a message box. */
  onDismiss?: () => void
  /** A small picture on the right, or a file icon. */
  media?: React.ReactNode
  /** A word in front of the name, such as "Replying to". */
  label?: string
}) {
  const active = Boolean(jumpTo || onJump)
  const body = (
    <>
      <span
        aria-hidden
        className={cn(
          "w-[3px] shrink-0 self-stretch transition-transform duration-200 ease-out group-hover/quote:scale-x-160 motion-reduce:transition-none",
          lineOf(author)
        )}
      />
      <span className="flex min-w-0 flex-1 flex-col py-1.5 text-left text-[0.8125rem] leading-4.5">
        <span className="truncate font-medium">
          {label ? (
            <span className="font-normal opacity-75">{label} </span>
          ) : null}
          {author}
        </span>
        <span className="line-clamp-2 opacity-75">{children}</span>
      </span>
      {media ? (
        <span
          data-slot="quoted-reply-media"
          className="my-1.5 flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-current/10 [&>img]:size-full [&>img]:object-cover [&>svg]:size-4"
        >
          {media}
        </span>
      ) : null}
    </>
  )
  const inner = "flex w-full min-w-0 items-center gap-2.5 overflow-hidden pr-2.5"

  return (
    <div
      data-slot="quoted-reply"
      className={cn(
        "group/quote relative flex min-w-0 items-center overflow-hidden rounded-md bg-current/8 transition-colors has-[button:hover]:bg-current/12",
        className
      )}
      {...props}
    >
      {active ? (
        <button
          type="button"
          onClick={() => {
            onJump?.()
            if (jumpTo) jumpToMessage(jumpTo)
          }}
          className={cn(
            inner,
            "rounded-md outline-none focus-visible:inset-ring-2 focus-visible:inset-ring-ring"
          )}
        >
          <span className="sr-only">Go to the message: </span>
          {body}
        </button>
      ) : (
        <div className={inner}>{body}</div>
      )}
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Stop replying"
          className="mr-1 flex size-8 shrink-0 items-center justify-center rounded-md opacity-70 outline-none hover:bg-current/10 hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <XIcon className="size-4" />
        </button>
      ) : null}
    </div>
  )
}

export { QuotedReply, jumpToMessage }
