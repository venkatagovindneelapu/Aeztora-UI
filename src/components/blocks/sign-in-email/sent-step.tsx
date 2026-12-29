"use client"

import * as React from "react"
import { ArrowUpRightIcon } from "lucide-react"

import { AsyncButton } from "@/components/ui/async-button"
import { Button, buttonVariants } from "@/components/ui/button"

import { inboxFor, sendLink } from "./email"
import { Logo, Row } from "./row"
import { clock, useCountdown } from "./use-countdown"

export function SentStep({
  email,
  onChangeEmail,
}: {
  email: string
  onChangeEmail: () => void
}) {
  const headingRef = React.useRef<HTMLHeadingElement>(null)
  const { left, restart } = useCountdown(30)
  const [busy, setBusy] = React.useState(false)
  const [sent, setSent] = React.useState(1)
  const inbox = inboxFor(email)

  // The form is gone, so tell screen readers where they are now.
  React.useEffect(() => headingRef.current?.focus(), [])

  async function sendAgain() {
    setBusy(true)
    await sendLink(email)
    setBusy(false)
    setSent(sent + 1)
    restart()
  }

  return (
    <>
      <Row grow className="flex flex-col justify-center py-16">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-3xl font-semibold tracking-tight outline-none"
        >
          Check your inbox
        </h1>
        <p className="mt-2 text-pretty text-muted-foreground">
          We sent a link to{" "}
          <span className="font-medium break-words text-foreground">
            {email}
          </span>
          . It works once, for the next 15 minutes.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          {inbox ? (
            <a
              href={inbox.href}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ size: "lg", className: "px-3" })}
            >
              Open {inbox.name}
              <ArrowUpRightIcon data-icon="inline-end" />
            </a>
          ) : null}
          <Button
            variant="outline"
            size="lg"
            className="px-3"
            onClick={onChangeEmail}
          >
            Use a different email
          </Button>
        </div>
      </Row>

      <Row className="py-5">
        <p className="text-xs text-muted-foreground">Look for this one</p>
        <div className="mt-3 flex gap-3 text-sm">
          <Logo className="size-9" />
          <div className="min-w-0 flex-1">
            <p className="flex items-baseline justify-between gap-4">
              <span className="truncate font-medium">Longhand</span>
              <span className="text-xs text-muted-foreground">Just now</span>
            </p>
            <p className="truncate">
              {sent > 1 ? "Your new link" : "Your link to sign in"}{" "}
              <span className="text-muted-foreground">
                from post@longhand.ink
              </span>
            </p>
          </div>
        </div>
      </Row>

      <Row className="flex min-h-14 items-center justify-between gap-4 py-2.5 text-sm">
        <p role="status" className="text-pretty text-muted-foreground">
          {sent > 1
            ? "Sent again. Only the newest link works."
            : "Nothing yet? Check spam."}
        </p>
        <AsyncButton
          variant="outline"
          status={busy ? "pending" : "idle"}
          pendingText="Sending"
          disabled={left > 0}
          onClick={sendAgain}
          className="tabular-nums"
        >
          {left > 0 ? `Send again in ${clock(left)}` : "Send again"}
        </AsyncButton>
      </Row>
    </>
  )
}
