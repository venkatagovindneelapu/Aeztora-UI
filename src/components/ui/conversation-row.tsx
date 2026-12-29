"use client"

import * as React from "react"
import { AtSignIcon, BellOffIcon, PinIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

type ListState = {
  value: string | undefined
  choose: (value: string) => void
  size: "default" | "compact"
  marker: string
}

const ListContext = React.createContext<ListState | null>(null)

/** A list of chats. It knows which one is open, and the arrow keys move through it. */
function ConversationList({
  value,
  defaultValue,
  onValueChange,
  size = "default",
  className,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<"ul">, "defaultValue"> & {
  /** The open chat. Use with `onValueChange`. */
  value?: string
  /** The chat that is open at first. */
  defaultValue?: string
  /** Called when someone opens another chat. */
  onValueChange?: (value: string) => void
  /** `default` has a face and two lines, `compact` is one line each. */
  size?: "default" | "compact"
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const marker = React.useId()
  const current = value ?? inner
  const state = {
    value: current,
    size,
    marker,
    choose: (next: string) => {
      setInner(next)
      onValueChange?.(next)
    },
  }

  return (
    <ListContext.Provider value={state}>
      <ul
        data-slot="conversation-list"
        data-size={size}
        className={cn("group/list flex min-w-0 flex-col gap-px text-sm", className)}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          const rows = [
            ...event.currentTarget.querySelectorAll<HTMLElement>(
              "[data-slot=conversation-row-button]"
            ),
          ]
          const at = rows.indexOf(event.target as HTMLElement)
          const next = {
            ArrowDown: at + 1,
            ArrowUp: at - 1,
            Home: 0,
            End: rows.length - 1,
          }[event.key]
          if (at < 0 || next === undefined) return
          event.preventDefault()
          rows[Math.max(0, Math.min(next, rows.length - 1))].focus()
        }}
        {...props}
      />
    </ListContext.Provider>
  )
}

/** One chat. */
function ConversationRow({
  value,
  name,
  src,
  icon,
  presence,
  time,
  from,
  unread = 0,
  mention = false,
  muted = false,
  pinned = false,
  draft,
  actions,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "value"> & {
  /** Which chat this is. The list gives it back in `onValueChange`. */
  value: string
  /** Name of the person or the group. */
  name: string
  /** Address of the photo. */
  src?: string
  /** Shown in place of a photo, for a group or a channel. */
  icon?: React.ReactNode
  /** Draws a presence dot on the face. */
  presence?: "online" | "away" | "busy" | "offline"
  /** When the last message came in, as you want it to read. */
  time?: string
  /** Who wrote the last message, such as "You". */
  from?: string
  /** How many messages wait. */
  unread?: number
  /** One of them names this person. */
  mention?: boolean
  /** No sound for this chat. The count turns grey. */
  muted?: boolean
  /** Stays on top of the list. */
  pinned?: boolean
  /** Text that was written but not sent. It takes the place of the last message. */
  draft?: string
  /** Buttons that take the place of the time while the row is hovered or focused. */
  actions?: React.ReactNode
}) {
  const list = React.useContext(ListContext)
  const calm = useReducedMotion()
  const active = list?.value === value
  const compact = list?.size === "compact"
  const waiting = unread > 0
  const loud = waiting && !muted

  const count = (
    <AnimatePresence initial={false}>
      {waiting ? (
        <motion.span
          key="count"
          initial={{ scale: calm ? 1 : 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: calm ? 1 : 0.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 28 }}
          className={cn(
            "flex h-4.5 min-w-4.5 shrink-0 items-center justify-center rounded-sm px-1 text-[0.6875rem] leading-none font-semibold tabular-nums",
            muted
              ? "bg-foreground/10 text-muted-foreground"
              : "bg-brand text-brand-foreground"
          )}
        >
          {unread > 99 ? "99+" : unread}
          <span className="sr-only"> unread</span>
        </motion.span>
      ) : null}
    </AnimatePresence>
  )

  return (
    <li
      data-slot="conversation-row"
      data-active={active || undefined}
      className={cn("group/row relative min-w-0", className)}
      {...props}
    >
      {active ? (
        <motion.span
          aria-hidden
          layoutId={calm ? undefined : `${list?.marker}-open`}
          transition={{ type: "spring", stiffness: 520, damping: 42 }}
          className="absolute inset-0 rounded-lg bg-accent"
        />
      ) : null}
      <button
        type="button"
        data-slot="conversation-row-button"
        aria-current={active ? "true" : undefined}
        onClick={() => list?.choose(value)}
        className={cn(
          "relative flex w-full min-w-0 items-center rounded-lg text-left transition-colors outline-none focus-visible:inset-ring-2 focus-visible:inset-ring-ring",
          compact ? "h-8 gap-2 px-2" : "gap-3 px-2.5 py-2",
          !active && "hover:bg-muted/60"
        )}
      >
        <Avatar
          size={compact ? "xs" : "lg"}
          shape={icon ? "square" : "circle"}
          className={cn(active && "[--avatar-surface:var(--accent)]")}
        >
          {src ? <AvatarImage src={src} alt="" /> : null}
          <AvatarFallback>{icon ?? name.charAt(0)}</AvatarFallback>
          {presence ? <AvatarBadge status={presence} /> : null}
        </Avatar>
        <span className={cn("min-w-0 flex-1", compact && "flex items-center gap-2")}>
          <span className="flex min-w-0 flex-1 items-center gap-1.5">
            <span
              className={cn(
                "truncate",
                loud ? "font-semibold" : "font-medium",
                compact && !loud && !active && "font-normal text-muted-foreground"
              )}
            >
              {name}
            </span>
            {muted ? (
              <BellOffIcon aria-label="Muted" className="size-3 shrink-0 text-muted-foreground" />
            ) : null}
            {!compact && time ? (
              <span
                className={cn(
                  "ml-auto shrink-0 pl-2 text-xs tabular-nums",
                  loud ? "text-brand" : "text-muted-foreground",
                  actions && "group-focus-within/row:opacity-0 group-hover/row:opacity-0"
                )}
              >
                {time}
              </span>
            ) : null}
          </span>
          {compact ? null : (
            <span className="mt-0.5 flex h-5 min-w-0 items-center gap-1.5">
              <span
                className={cn(
                  "min-w-0 flex-1 truncate",
                  loud ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {draft ? (
                  <>
                    <span className="text-destructive">Draft: </span>
                    {draft}
                  </>
                ) : (
                  <>
                    {from ? <span className="text-foreground">{from}: </span> : null}
                    {children}
                  </>
                )}
              </span>
              {mention ? (
                <AtSignIcon aria-label="Mentions you" className="size-3.5 shrink-0 text-brand" />
              ) : null}
              {pinned && !waiting ? (
                <PinIcon aria-label="Pinned" className="size-3.5 shrink-0 text-muted-foreground" />
              ) : null}
              {count}
            </span>
          )}
          {compact ? (
            <>
              {mention ? (
                <AtSignIcon aria-label="Mentions you" className="size-3.5 shrink-0 text-brand" />
              ) : null}
              {count}
            </>
          ) : null}
        </span>
      </button>
      {actions ? (
        <span
          data-slot="conversation-row-actions"
          className="absolute top-1 right-1.5 flex opacity-0 transition-opacity group-focus-within/row:opacity-100 group-hover/row:opacity-100 pointer-coarse:hidden"
        >
          {actions}
        </span>
      ) : null}
    </li>
  )
}

export { ConversationList, ConversationRow }
