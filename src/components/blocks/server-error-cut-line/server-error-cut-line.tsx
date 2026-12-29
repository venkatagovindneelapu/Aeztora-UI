"use client"

import * as React from "react"
import { CheckIcon, RotateCwIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { cn } from "@/lib/utils"

import { CutLine } from "./cut-line"
import { clock, errorNumber, message, sendAgain, waits } from "./data"

type State = "waiting" | "trying" | "stopped" | "done"

export function ServerErrorCutLine() {
  const [state, setState] = React.useState<State>("waiting")
  /** Seconds after the first failure, one entry per failed try. */
  const [failed, setFailed] = React.useState([0])
  const [now, setNow] = React.useState(0)
  const alive = React.useRef(true)

  const next = failed[failed.length - 1] + waits[Math.min(failed.length, waits.length) - 1]
  const left = Math.max(0, next - now)

  React.useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])

  const tryNow = React.useCallback(async () => {
    setState("trying")
    const worked = await sendAgain(failed.length + 1)
    if (!alive.current) return
    if (worked) return setState("done")
    setFailed((all) => [...all, now + 1])
    setNow(now + 1)
    setState("waiting")
  }, [failed.length, now])

  React.useEffect(() => {
    if (state !== "waiting") return
    const timer = setTimeout(() => (left > 0 ? setNow((second) => second + 1) : void tryNow()), left > 0 ? 1000 : 0)
    return () => clearTimeout(timer)
  }, [state, left, tryNow])

  const done = state === "done"

  return (
    <section className="flex min-h-svh flex-col justify-center py-14 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm text-muted-foreground">{done ? "Kelda Boatworks" : "Error 500, our fault"}</p>
        <h1 aria-live="polite" className="mt-3 max-w-4xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          {done ? "Your message got through" : "Your message got stuck on our side"}
        </h1>
      </div>

      <div className="mt-10 sm:mt-14">
        <CutLine whole={done} trying={state === "trying"} />
      </div>

      <div className="mx-auto mt-6 grid w-full max-w-7xl gap-x-16 gap-y-12 px-4 sm:px-6 lg:grid-cols-[1fr_24rem] lg:px-8">
        <div className="rounded-xl bg-muted p-1 ring-1 ring-foreground/5 ring-inset">
          <div className="flex min-h-10 items-center justify-between gap-3 pr-1 pl-4 text-sm">
            <span className="font-medium">{done ? "What we received" : "Nothing you wrote is lost"}</span>
            <CopyButton value={message} size="sm">
              Copy the text
            </CopyButton>
          </div>
          <p className="rounded-lg bg-card p-4 text-sm leading-6 whitespace-pre-line shadow-raised ring-1 ring-foreground/10 sm:p-5">{message}</p>
        </div>

        <div>
          <h2 className="text-lg font-medium" aria-live="polite">
            {done ? "Tomas answers by tomorrow noon" : state === "trying" ? "Trying again now" : state === "stopped" ? "We stopped trying" : "This page tries again by itself"}
          </h2>
          <ol className="mt-4 divide-y border-y text-sm tabular-nums">
            {failed.map((second) => (
              <li key={second} className="flex items-center gap-3 py-2.5">
                <XIcon className="size-4 text-destructive" />
                <span>{clock(second)}</span>
                <span className="ml-auto text-muted-foreground">The workshop did not answer</span>
              </li>
            ))}
            <li className="flex items-center gap-3 py-2.5">
              {done ? <CheckIcon className="size-4 text-success" /> : <RotateCwIcon className={cn("size-4 text-muted-foreground", state === "trying" && "animate-spin motion-reduce:animate-none")} />}
              <span>{done || state === "trying" ? clock(now) : state === "stopped" ? "Paused" : clock(next)}</span>
              <span className="ml-auto text-muted-foreground">{done ? "Delivered" : state === "trying" ? "On its way" : state === "stopped" ? "Try when you like" : `In ${left} seconds`}</span>
            </li>
          </ol>
          <div className="mt-5 flex flex-wrap gap-2">
            {done ? (
              <Button size="lg" nativeButton={false} render={<a href="#workshop" />}>
                Back to the workshop
              </Button>
            ) : (
              <>
                <Button size="lg" disabled={state === "trying"} onClick={() => void tryNow()}>
                  Try now
                </Button>
                <Button size="lg" variant="outline" disabled={state === "trying"} onClick={() => setState(state === "stopped" ? "waiting" : "stopped")}>
                  {state === "stopped" ? "Keep trying" : "Stop trying"}
                </Button>
              </>
            )}
          </div>
          {done ? null : (
            <p className="mt-6 text-sm leading-6 text-muted-foreground">
              In a hurry? Ring 0555 0142 and say{" "}
              <span className="font-mono text-foreground">{errorNumber}</span>.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
