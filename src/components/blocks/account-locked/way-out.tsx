"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { CheckIcon, LoaderCircleIcon, LockIcon, LockOpenIcon, ShieldAlertIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

import { steps } from "./data"

/** The right side: what to do next. It follows from the answers. */
export function WayOut({ left, strangers }: { left: number; strangers: number }) {
  const calm = useReducedMotion()
  const [sent, setSent] = React.useState(false)
  const [done, setDone] = React.useState(-1)
  const way = strangers ? "secure" : left ? "wait" : "unlock"
  const busy = done >= 0 && done < steps.length

  React.useEffect(() => {
    if (!busy) return
    const timer = setTimeout(() => setDone(done + 1), 900)
    return () => clearTimeout(timer)
  }, [busy, done])

  const Icon = way === "secure" ? ShieldAlertIcon : way === "unlock" ? LockOpenIcon : LockIcon

  return (
    <div aria-live="polite" className="border bg-card p-5 shadow-raised sm:p-7">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={way} initial={calm ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={calm ? undefined : { opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.28 }}>
          <Icon className={cn("size-8", way === "secure" ? "text-destructive" : way === "unlock" ? "text-success" : "text-muted-foreground")} strokeWidth={1.5} />
          {way === "wait" ? (
            <>
              <h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight">First tell us who it was</h2>
              <p className="mt-2 text-pretty text-muted-foreground">Your answers decide what is safe. If it was all you, one mail opens the account again.</p>
              <p className="mt-6 flex gap-1" aria-hidden>
                {[0, 1, 2, 3, 4].map((one) => <span key={one} className={cn("h-1.5 flex-1 transition-colors", one < 5 - left ? "bg-foreground" : "bg-foreground/15")} />)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground tabular-nums">{5 - left} of 5 answered</p>
            </>
          ) : way === "unlock" ? (
            <>
              <h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight">{sent ? "Look in your inbox" : "Good, then it was only typing"}</h2>
              <p className="mt-2 text-pretty text-muted-foreground">{sent ? "Press the button in the mail within an hour. After that you can sign in or choose a new password." : "We mail a link to l•••@vandamme.be. It opens the account and lets you choose a new password."}</p>
              <Button size="lg" className="mt-6 h-11 w-full" disabled={sent} onClick={() => setSent(true)}>
                {sent ? <CheckIcon data-icon="inline-start" /> : null}
                {sent ? "Sent" : "Mail me the link"}
              </Button>
              <p className="mt-3 text-sm text-muted-foreground">Or wait: it opens by itself at 23:46.</p>
            </>
          ) : (
            <>
              <h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight">{done === steps.length ? "The door is closed" : strangers === 1 ? "One try was not you" : `${strangers} tries were not you`}</h2>
              <p className="mt-2 text-pretty text-muted-foreground">{done === steps.length ? "The letter comes in 2 working days. Your savings cannot be moved until you use the code in it." : "Nobody got in. We close everything all the same, and you start again with a new code."}</p>
              <ol className="mt-5 divide-y border-y text-sm">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-center gap-3 py-3">
                    <span className={cn("flex size-6 shrink-0 items-center justify-center border text-xs font-medium tabular-nums", done > index && "border-transparent bg-success text-background")}>
                      {done > index ? <CheckIcon className="size-3.5" /> : done === index ? <LoaderCircleIcon className="size-3.5 animate-spin motion-reduce:animate-none" /> : index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              {done === steps.length ? null : (
                <Button size="lg" className="mt-6 h-11 w-full" disabled={busy} onClick={() => setDone(0)}>
                  {busy ? "Closing" : "Close everything now"}
                </Button>
              )}
              <p className="mt-3 text-sm text-muted-foreground">Prefer to talk? Call 0800 41 220, open until midnight.</p>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
