"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

const never = () => () => {}
const PREFIX = "hint-dot:"

function wasRead(key: string | undefined) {
  if (!key) return false
  try {
    return localStorage.getItem(PREFIX + key) !== null
  } catch {
    return false
  }
}

const corners = {
  "top-right": "top-0 right-0 translate-x-1/2 -translate-y-1/2",
  "top-left": "top-0 left-0 -translate-x-1/2 -translate-y-1/2",
  "bottom-right": "right-0 bottom-0 translate-x-1/2 translate-y-1/2",
  "bottom-left": "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
}

/** A dot on the corner of something new. It opens a short tip and is gone once the tip was read. */
function HintDot({
  title,
  description,
  media,
  action,
  closeText = "Got it",
  corner = "top-right",
  side = "bottom",
  align = "center",
  remember,
  read: readProp,
  onRead,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"span">, "title"> & {
  /** The heading of the tip. It also names the dot for screen readers. */
  title: string
  /** One or two sentences. */
  description?: React.ReactNode
  /** A picture above the text, edge to edge. */
  media?: React.ReactNode
  /** An extra button, such as a link to the help page. */
  action?: React.ReactNode
  /** The words on the button that closes the tip. */
  closeText?: string
  /** Which corner of the children the dot sits on. */
  corner?: keyof typeof corners
  side?: React.ComponentProps<typeof PopoverContent>["side"]
  align?: React.ComponentProps<typeof PopoverContent>["align"]
  /** A name to keep in the browser, so the dot stays away on the next visit. */
  remember?: string
  /** Whether the tip was read. Use with `onRead` to keep it on your side. */
  read?: boolean
  /** Called once the tip was opened and closed. */
  onRead?: () => void
  /** What the dot sits on. */
  children: React.ReactNode
}) {
  const root = React.useRef<HTMLSpanElement>(null)
  const [inner, setInner] = React.useState(false)
  // The server does not know what this browser remembers, so the dot waits for the page.
  const stored = React.useSyncExternalStore(
    never,
    () => wasRead(remember),
    () => remember !== undefined
  )
  const read = readProp ?? (inner || stored)

  function finish() {
    setInner(true)
    onRead?.()
    if (!remember) return
    try {
      localStorage.setItem(PREFIX + remember, "read")
    } catch {
      // A browser that keeps nothing shows the dot again next time.
    }
  }

  return (
    <span
      ref={root}
      data-slot="hint-dot"
      data-read={read ? "" : undefined}
      className={cn("relative inline-flex", className)}
      {...props}
    >
      {children}
      <Popover
        onOpenChange={(open) => {
          if (!open) finish()
        }}
      >
        <PopoverTrigger
          data-slot="hint-dot-trigger"
          aria-label={`New: ${title}`}
          disabled={read}
          className={cn(
            // The dot is small, the part that listens is 32 pixels.
            "group/dot absolute z-10 flex size-8 cursor-pointer items-center justify-center rounded-full outline-none transition-[scale,opacity] duration-300 disabled:pointer-events-none disabled:scale-0 disabled:opacity-0 motion-reduce:transition-opacity",
            corners[corner]
          )}
        >
          <span
            aria-hidden
            className="absolute size-3 rounded-full bg-brand/60 motion-safe:animate-ping motion-safe:[animation-duration:2.4s] group-hover/dot:[animation-play-state:paused] group-focus-visible/dot:[animation-play-state:paused] group-data-popup-open/dot:animate-none motion-reduce:opacity-0"
          />
          <span
            aria-hidden
            className="relative size-3 rounded-full border-2 border-background bg-brand transition-[scale] group-hover/dot:scale-125 group-focus-visible/dot:ring-3 group-focus-visible/dot:ring-ring/60 group-data-popup-open/dot:scale-125 motion-reduce:transition-none"
          />
        </PopoverTrigger>
        <PopoverContent
          data-slot="hint-dot-content"
          side={side}
          align={align}
          anchor={root}
          sideOffset={10}
          // The dot is gone by then, so the focus goes to what it was sitting on.
          finalFocus={() =>
            root.current?.querySelector<HTMLElement>(
              ":is(a, button, input):not([data-slot=hint-dot-trigger])"
            ) ?? true
          }
          className="w-68 gap-0 p-0"
        >
          {media ? (
            <div
              data-slot="hint-dot-media"
              className="overflow-hidden border-b *:[img,svg,video]:h-28 *:[img,svg,video]:w-full *:[img,svg,video]:object-cover"
            >
              {media}
            </div>
          ) : null}
          <div className="grid gap-1 p-3.5">
            <PopoverTitle>{title}</PopoverTitle>
            {description ? (
              <PopoverDescription>{description}</PopoverDescription>
            ) : null}
            <div className="mt-2.5 flex items-center gap-2">
              <PopoverClose render={<Button size="sm" />}>{closeText}</PopoverClose>
              {action}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </span>
  )
}

/** Makes the browser forget a hint, so its dot shows again on the next visit. */
function forgetHint(remember: string) {
  try {
    localStorage.removeItem(PREFIX + remember)
  } catch {
    // Nothing was kept, so there is nothing to forget.
  }
}

export { forgetHint, HintDot }
