"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"

type FollowState = "none" | "requested" | "following"

const WORDS = {
  follow: "Follow",
  request: "Request",
  requested: "Requested",
  cancel: "Cancel",
  following: "Following",
  unfollow: "Unfollow",
}
type Word = keyof typeof WORDS

/** One drawing for every state: the plus draws into a tick, turns into a cross, or gives way to a clock. */
function FollowIcon({ shape }: { shape: "plus" | "tick" | "cross" | "clock" }) {
  const line =
    "transition-[stroke-dashoffset,opacity] duration-250 ease-out motion-reduce:transition-none"
  const cross = shape === "plus" || shape === "cross"
  const draw = (shown: boolean) => ({
    pathLength: 1,
    strokeDasharray: 1,
    strokeDashoffset: shown ? 0 : 1,
    className: cn(line, shown ? "opacity-100" : "opacity-0"),
  })

  return (
    <svg
      aria-hidden
      data-icon="inline-start"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g
        className={cn(
          "origin-center transition-[rotate] duration-250 ease-out motion-reduce:transition-none",
          shape === "cross" && "rotate-45"
        )}
      >
        <path d="M12 5v14" {...draw(cross)} />
        <path d="M5 12h14" {...draw(cross)} />
      </g>
      <path d="M4.5 12.5l5 5L19.5 7" {...draw(shape === "tick")} />
      <circle cx="12" cy="12" r="8.5" {...draw(shape === "clock")} />
      <path d="M12 7.5V12l3 2" {...draw(shape === "clock")} />
    </svg>
  )
}

/** Follow, requested or following. Pointing at it, or reaching it with the keyboard, shows what the next press will do. */
function FollowButton({
  name,
  value,
  defaultValue = "none",
  onValueChange,
  approval = false,
  words,
  size = "default",
  className,
  onClick,
  onFocus,
  onBlur,
  onPointerEnter,
  onPointerLeave,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "value" | "defaultValue" | "variant" | "children"> & {
  /** Who or what is followed. Screen readers hear it after the word, such as "Follow Hana Veldt". */
  name: string
  /** The state, when you keep it yourself. Use with `onValueChange`. */
  value?: FollowState
  /** The state at the start. */
  defaultValue?: FollowState
  /** Called with the state after a press. */
  onValueChange?: (value: FollowState) => void
  /** The other side has to say yes first, so a press asks instead of following. */
  approval?: boolean
  /** Other words, for example in another language. */
  words?: Partial<typeof WORDS>
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [near, setNear] = React.useState(false)
  const state = value ?? inner
  const text = { ...WORDS, ...words }

  // Right after a press the button says what it is now. What it would do next comes when people return to it.
  const shown: Word =
    state === "none"
      ? approval
        ? "request"
        : "follow"
      : state === "requested"
        ? near
          ? "cancel"
          : "requested"
        : near
          ? "unfollow"
          : "following"
  const leaving = shown === "cancel" || shown === "unfollow"
  const order: Word[] = approval
    ? ["request", "requested", "cancel", "following", "unfollow"]
    : ["follow", "following", "unfollow"]
  const at = order.indexOf(shown)

  function press() {
    const next = state !== "none" ? "none" : approval ? "requested" : "following"
    setNear(false)
    setInner(next)
    onValueChange?.(next)
  }

  return (
    <Button
      data-slot="follow-button"
      data-state={state}
      variant={state === "none" ? "default" : "outline"}
      size={size}
      aria-label={`${text[shown]} ${name}`}
      className={cn(
        "overflow-clip",
        leaving &&
          "border-destructive/40! text-destructive! hover:bg-destructive/10!",
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) press()
      }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event)
        if (event.pointerType === "mouse") setNear(true)
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        setNear(false)
      }}
      onFocus={(event) => {
        onFocus?.(event)
        if (event.currentTarget.matches(":focus-visible")) setNear(true)
      }}
      onBlur={(event) => {
        onBlur?.(event)
        setNear(false)
      }}
      {...props}
    >
      <FollowIcon
        shape={
          leaving
            ? "cross"
            : state === "following"
              ? "tick"
              : state === "requested"
                ? "clock"
                : "plus"
        }
      />
      {/* Every word lies in the same cell, so the button is as wide as its longest word and never jumps. */}
      <span className="grid text-left">
        {order.map((word, index) => (
          <span
            key={word}
            aria-hidden={word !== shown}
            className={cn(
              "transition-[translate,opacity] duration-250 ease-out [grid-area:1/1] motion-reduce:transition-none",
              index < at && "-translate-y-full opacity-0",
              index > at && "translate-y-full opacity-0"
            )}
          >
            {text[word]}
          </span>
        ))}
      </span>
    </Button>
  )
}

export { FollowButton, type FollowState }
