"use client"

import * as React from "react"
import { AnimatePresence } from "motion/react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { CookieBanner } from "./cookie-banner"
import { CookieDialog } from "./cookie-dialog"
import { everything, inWords, onlyNeeded, timetable, type Choice } from "./cookies"
import { Film } from "./film"

/** The banner on a baking journal. The choice lives in this component: save it wherever your own site keeps such things. */
export function BannerCookies() {
  const [choice, setChoice] = React.useState<Choice | null>(null)
  const [choosing, setChoosing] = React.useState(false)
  const again = React.useRef<HTMLButtonElement>(null)

  const save = (next: Choice) => {
    setChoice(next)
    setChoosing(false)
    // The banner goes away, so focus moves to the button that brings the choices back.
    requestAnimationFrame(() => again.current?.focus({ preventScroll: true }))
  }

  return (
    <div className="flex min-h-svh w-full flex-col bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 text-sm sm:px-6">
          <span className="text-base font-semibold tracking-tight">The Long Proof</span>
          <span className="font-mono text-[0.6875rem] tracking-[0.12em] text-muted-foreground uppercase">
            Issue 31<span className="max-sm:hidden">, bread that takes its time</span>
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <h1 className="max-w-4xl text-5xl leading-[0.98] font-semibold tracking-[-0.045em] text-balance sm:text-7xl">
          A loaf that waits for you, not the other way round
        </h1>
        <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
          <Film allowed={choice?.video ?? false} onAllow={() => setChoice({ ...(choice ?? onlyNeeded), video: true })} />
          <div>
            <h2 className="font-medium">One loaf, two days</h2>
            <ol className="mt-3 border-t text-sm">
              {timetable.map((row) => (
                <li key={row.step} className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] gap-x-2 border-b py-2.5">
                  <span className="font-mono text-xs leading-5 text-muted-foreground tabular-nums">{row.time}</span>
                  <span>{row.step}</span>
                  <span className="text-muted-foreground tabular-nums">{row.length}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm text-pretty text-muted-foreground">
              Cold slows the yeast and lets the flavour catch up. Leave it ten hours or eighteen. It will not mind.
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t bg-muted">
        <div className="mx-auto flex min-h-14 max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-sm text-muted-foreground sm:px-6">
          <p role="status">{choice ? `Cookies you allow: ${inWords(choice).toLowerCase()}.` : "No cookies set yet."}</p>
          <Button ref={again} variant="ghost" size="sm" className={cn("-mx-2.5 hover:bg-foreground/5", !choice && "invisible")} onClick={() => setChoosing(true)}>
            Change cookies
          </Button>
        </div>
      </footer>

      <AnimatePresence>
        {choice ? null : (
          <CookieBanner
            key="banner"
            onAccept={() => save(everything)}
            onDecline={() => save(onlyNeeded)}
            onChoose={() => setChoosing(true)}
          />
        )}
      </AnimatePresence>
      <CookieDialog open={choosing} onOpenChange={setChoosing} choice={choice ?? onlyNeeded} onSave={save} />
    </div>
  )
}
