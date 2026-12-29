"use client"

import * as React from "react"
import { ArrowRightIcon, MailIcon, MoonIcon, RotateCwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { address, brand } from "./data"
import { LifeLine } from "./life-line"

const LIFE = 15 * 60
const link = "rounded-sm font-medium text-foreground underline underline-offset-4 outline-none hover:no-underline focus-visible:ring-3 focus-visible:ring-ring/50"

export function LinkExpired() {
  const [left, setLeft] = React.useState<number | null>(null)
  const renewed = left !== null
  const title = React.useRef<HTMLHeadingElement>(null)

  React.useEffect(() => {
    if (!left) return
    const timer = setTimeout(() => setLeft(left - 1), 1000)
    return () => clearTimeout(timer)
  }, [left])

  const send = () => {
    setLeft(LIFE)
    title.current?.focus({ preventScroll: true })
  }

  return (
    <section className="flex min-h-svh w-full flex-col bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex items-center gap-2 font-medium">
          <MoonIcon className="size-5" />
          {brand}
        </header>

        <div className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div aria-live="polite">
            <h1 ref={title} tabIndex={-1} className="max-w-3xl font-heading text-4xl font-semibold tracking-tight text-balance outline-none sm:text-6xl">
              {renewed ? "A new link is in your inbox" : "This link stopped working at 09:27"}
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-muted-foreground sm:text-lg">
              {renewed ? "Open it on this device and you are signed in. The old link stays closed." : "A sign-in link lives for 15 minutes. You opened this one 74 minutes later. Nothing is wrong with your account."}
            </p>
          </div>
          {renewed ? (
            <p className="font-heading text-5xl leading-none font-semibold tracking-tight tabular-nums sm:text-6xl">
              <span className="sr-only">Time left: </span>
              {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
              <span className="mt-2 block font-sans text-sm font-normal tracking-normal text-muted-foreground">left to open it</span>
            </p>
          ) : (
            <Button size="lg" className="h-12 w-fit px-5 text-base" onClick={send}>
              <MailIcon data-icon="inline-start" />
              Send a new link
            </Button>
          )}
        </div>

        <div className="mt-12 sm:mt-16">
          <LifeLine renewed={renewed} />
        </div>

        <footer className="mt-auto grid gap-x-10 gap-y-6 pt-14 text-sm sm:grid-cols-3">
          <div className="border-t pt-3">
            <p className="text-muted-foreground">It goes to</p>
            <p className="mt-1 font-medium">{address}</p>
            <a href="#other-address" className="mt-1 inline-block rounded-sm text-muted-foreground underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">Use another address</a>
          </div>
          <div className="border-t pt-3">
            <p className="text-muted-foreground">{renewed ? "Nothing there yet?" : "In a hurry?"}</p>
            {renewed ? (
              <Button variant="outline" className="mt-2" disabled={left > LIFE - 30} onClick={send}>
                <RotateCwIcon data-icon="inline-start" />
                <span className="tabular-nums">{left > LIFE - 30 ? `Send again in ${left - (LIFE - 30)} s` : "Send again"}</span>
              </Button>
            ) : (
              <a href="#password" className={`${link} mt-1 inline-flex items-center gap-1`}>
                Sign in with your password
                <ArrowRightIcon className="size-3.5" />
              </a>
            )}
          </div>
          <div className="border-t pt-3">
            <p className="text-muted-foreground">Why only 15 minutes?</p>
            <p className="mt-1 text-pretty">So a link in an old message can never open your books for somebody else.</p>
          </div>
        </footer>
      </div>
    </section>
  )
}
