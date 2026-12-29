"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { BellIcon, BellOffIcon, BellRingIcon, CheckIcon, CornerLeftUpIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

type PrimerState = "ask" | "waiting" | "granted" | "denied"

async function askBrowser(): Promise<NotificationPermission> {
  if (!("Notification" in window)) return "denied"
  return Notification.requestPermission()
}

/**
 * Asks in your own words first. A browser asks only once, so its box opens only for people who already said yes here.
 */
function PermissionPrimer({
  title = "Turn on notices?",
  description,
  samples,
  grantedText = "Notices are on. This is what they look like.",
  steps = ["Open the settings next to the address of this page", "Set notifications to Allow", "Load the page again"],
  request = askBrowser,
  onResult,
  onLater,
  defaultState = "ask",
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title" | "children"> & {
  /** The question. */
  title?: string
  /** What people get out of it, in one or two sentences. */
  description: React.ReactNode
  /** Examples of real notices, the first in front. `PermissionPrimerSample` draws one. */
  samples: React.ReactNode
  /** Shown once notices are on. */
  grantedText?: string
  /** How to undo a block. */
  steps?: string[]
  /** Asks the browser. Change it for a phone app or a test. */
  request?: () => Promise<NotificationPermission>
  /** Called with the answer of the browser. */
  onResult?: (answer: NotificationPermission) => void
  /** Called for "Not now". Ask again another day. */
  onLater?: () => void
  /** The state to start in, when you know the answer already. */
  defaultState?: "ask" | "granted" | "denied"
}) {
  const calm = useReducedMotion()
  const titleId = React.useId()
  const [state, setState] = React.useState<PrimerState>(defaultState)
  const cards = React.Children.toArray(samples).slice(0, 3)

  async function ask() {
    setState("waiting")
    const answer = await request()
    setState(answer === "default" ? "ask" : answer)
    onResult?.(answer)
  }

  const Icon = state === "granted" ? BellRingIcon : state === "denied" ? BellOffIcon : BellIcon

  return (
    <section
      aria-labelledby={titleId}
      data-slot="permission-primer"
      data-state={state}
      className={cn("w-full max-w-sm overflow-hidden rounded-xl border bg-card text-sm text-card-foreground shadow-raised", className)}
      {...props}
    >
      <div aria-hidden className="relative h-32 overflow-hidden border-b bg-muted">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            initial={false}
            animate={
              state === "granted"
                ? { y: index ? -90 : 32, scale: 1, opacity: index ? 0 : 1 }
                : { y: 22 + index * 26, scale: 1 - index * 0.05, opacity: state === "denied" ? 0.45 : 1 }
            }
            transition={calm ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 24, delay: index * 0.04 }}
            style={{ zIndex: 3 - index }}
            className="absolute inset-x-6 top-0"
          >
            {card}
          </motion.div>
        ))}
      </div>
      <div className="p-4" aria-live="polite">
        <h3 id={titleId} className="flex items-center gap-2 font-heading text-base font-medium">
          <Icon className="size-4 shrink-0" />
          {state === "granted" ? "Notices are on" : state === "denied" ? "This browser blocks notices" : title}
        </h3>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={state}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: calm ? 0 : 0.12 }}
          >
            {state === "denied" ? (
              <ol className="mt-3 flex flex-col gap-2">
                {steps.map((step, index) => (
                  <li key={step} className="flex gap-2.5">
                    <span className="grid size-5 shrink-0 place-items-center rounded-sm bg-muted text-xs font-medium tabular-nums">{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-1 text-pretty text-muted-foreground">{state === "granted" ? grantedText : description}</p>
            )}
            {state === "waiting" ? (
              <p className="mt-4 flex h-8 items-center gap-2 font-medium">
                <CornerLeftUpIcon className="size-4" />
                Now choose Allow at the top
                <Spinner className="ml-auto" />
              </p>
            ) : state === "granted" ? (
              <p className="mt-4 flex h-8 items-center gap-2 font-medium">
                <CheckIcon className="size-4 text-success" />
                You can turn them off at any time
              </p>
            ) : state === "ask" ? (
              <div className="mt-4 flex gap-2">
                <Button data-slot="permission-primer-allow" onClick={ask}>
                  Turn on notices
                </Button>
                {onLater ? (
                  <Button variant="ghost" onClick={onLater}>
                    Not now
                  </Button>
                ) : null}
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

/** A small picture of one notice. It is only an example, so screen readers skip it. */
function PermissionPrimerSample({
  media,
  title,
  time,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  /** An icon, or a photo. */
  media?: React.ReactNode
  title: React.ReactNode
  time?: string
}) {
  return (
    <div
      data-slot="permission-primer-sample"
      className={cn("flex h-15 items-center gap-2.5 rounded-lg border bg-popover px-2.5 text-[0.8125rem] leading-4.5 text-popover-foreground shadow-floating", className)}
      {...props}
    >
      <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted [&>img]:size-full [&>img]:object-cover [&>svg]:size-4">{media}</span>
      <div className="min-w-0 flex-1">
        <p className="flex justify-between gap-2 font-medium">
          <span className="truncate">{title}</span>
          <span className="shrink-0 text-xs font-normal text-muted-foreground tabular-nums">{time}</span>
        </p>
        <p className="truncate text-muted-foreground">{children}</p>
      </div>
    </div>
  )
}

export { PermissionPrimer, PermissionPrimerSample }
