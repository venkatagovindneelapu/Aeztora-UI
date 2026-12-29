"use client"

import * as React from "react"
import { motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

type ReceiptStatus = "sending" | "sent" | "delivered" | "read" | "failed"

const words: Record<ReceiptStatus, string> = {
  sending: "Sending",
  sent: "Sent",
  delivered: "Delivered",
  read: "Read",
  failed: "Not sent",
}

/** The mark itself. One drawing for all states: the circle opens into a tick, and the second tick is drawn behind it. */
function ReceiptMark({
  status,
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "children"> & { status: ReceiptStatus }) {
  const calm = useReducedMotion()
  const waiting = status === "sending"
  const failed = status === "failed"
  const draw = (shown: boolean, delay = 0) => ({
    initial: false as const,
    animate: { pathLength: shown ? 1 : 0, opacity: shown ? 1 : 0 },
    transition: calm
      ? { duration: 0 }
      : {
          pathLength: { duration: 0.26, delay: shown ? delay : 0, ease: "easeOut" as const },
          opacity: { duration: 0.08, delay: shown ? delay : 0 },
        },
  })

  return (
    <svg
      viewBox="0 0 22 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      data-slot="receipt-mark"
      data-status={status}
      className={cn(
        "h-4 w-5.5 shrink-0 text-muted-foreground transition-colors duration-300 data-[status=failed]:text-destructive data-[status=read]:text-brand",
        className
      )}
      {...props}
    >
      <motion.circle cx="13" cy="8" r="5.6" {...draw(waiting || failed)} />
      <motion.path d="M13 5v3.2l2 1.4" {...draw(waiting, 0.1)} />
      <motion.path d="M13 5.2v3.3M13 10.9v.05" {...draw(failed, 0.1)} />
      <motion.path
        d="M8.5 8.6l3 3 6.6-7"
        {...draw(!waiting && !failed, 0.08)}
      />
      <motion.path
        d="M3.4 8.6l3 3 .8-.85M10 7.7l3-3.1"
        {...draw(status === "delivered" || status === "read", 0.16)}
      />
    </svg>
  )
}

/** The state of a message you sent, with an optional time and a way to try again. */
function ReadReceipt({
  status,
  time,
  label = "hidden",
  onRetry,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  /** How far the message got. */
  status: ReceiptStatus
  /** A time to show in front of the mark. */
  time?: string
  /** Show the word next to the mark. Screen readers always hear it. */
  label?: "hidden" | "visible"
  /** Shows a button after a failed message. */
  onRetry?: () => void
}) {
  return (
    <span
      data-slot="read-receipt"
      data-status={status}
      className={cn(
        "inline-flex min-h-5 items-center gap-1 text-xs text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    >
      {time ? <span>{time}</span> : null}
      <span
        role="status"
        className={cn(
          status === "failed" && "text-destructive",
          status !== "failed" && label === "hidden" && "sr-only"
        )}
      >
        {words[status]}
      </span>
      <ReceiptMark status={status} />
      {status === "failed" && onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="relative rounded-sm font-medium text-foreground underline underline-offset-3 outline-none after:absolute after:-inset-2 hover:no-underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Send again
        </button>
      ) : null}
    </span>
  )
}

type Reader = {
  /** Full name. */
  name: string
  /** Address of the photo. */
  src?: string
  /** When they saw it. Leave it out for people who have not. */
  time?: string
}

function ReaderFace({ reader }: { reader: Reader }) {
  return (
    <Avatar size="xs" className="ring-2 ring-[color:var(--avatar-surface,var(--background))]">
      {reader.src ? <AvatarImage src={reader.src} alt="" /> : null}
      <AvatarFallback>{reader.name.charAt(0)}</AvatarFallback>
    </Avatar>
  )
}

/** Small faces of everyone who has seen a message. Press them for the list with times. */
function ReadBy({
  readers,
  max = 4,
  className,
  ...props
}: Omit<React.ComponentProps<typeof PopoverTrigger>, "children"> & {
  /** Everyone in the chat. People with a time have seen it. */
  readers: Reader[]
  /** How many faces to show. */
  max?: number
}) {
  const calm = useReducedMotion()
  const seen = readers.filter((reader) => reader.time)
  const waiting = readers.filter((reader) => !reader.time)
  const all = waiting.length === 0

  return (
    <Popover>
      <PopoverTrigger
        data-slot="read-by"
        className={cn(
          "relative inline-flex h-6 items-center gap-1.5 rounded-md px-1 text-xs text-muted-foreground transition-colors outline-none after:absolute after:-inset-1 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-popup-open:text-foreground",
          className
        )}
        {...props}
      >
        <span aria-hidden className="flex -space-x-1.5">
          {seen.slice(0, max).map((reader) => (
            <motion.span
              key={reader.name}
              className="rounded-full"
              initial={calm ? false : { y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
            >
              <ReaderFace reader={reader} />
            </motion.span>
          ))}
        </span>
        <span className="tabular-nums">
          {all ? "Seen by everyone" : `Seen by ${seen.length} of ${readers.length}`}
        </span>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-60 gap-0 p-1 [--avatar-surface:var(--popover)]"
      >
        <PopoverTitle className="px-2 pt-1.5 pb-1 text-xs text-muted-foreground">
          Seen by {seen.length}
        </PopoverTitle>
        <ul>
          {[...seen, ...waiting].map((reader, index) => (
            <li
              key={reader.name}
              className={cn(
                "flex h-8 items-center gap-2 px-2",
                index === seen.length && index > 0 && "mt-1 h-9 border-t pt-1",
                !reader.time && "text-muted-foreground"
              )}
            >
              <ReaderFace reader={reader} />
              <span className="min-w-0 flex-1 truncate">{reader.name}</span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {reader.time ?? "Not yet"}
              </span>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  )
}

export { ReadReceipt, ReceiptMark, ReadBy, type ReceiptStatus, type Reader }
