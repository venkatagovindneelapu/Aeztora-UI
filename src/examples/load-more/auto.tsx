"use client"

import * as React from "react"
import { LoadMore } from "@/components/ui/load-more"

const total = 48
const names = ["Paid by card", "Refund sent", "Payout to the bank", "Paid by transfer", "Fee for June", "Paid in cash"]
const row = (i: number) => ({ id: 9048 - i, name: names[(i * 5) % names.length], amount: `$${((i * 37) % 190) + 12}.${i % 2 ? "50" : "00"}` })

export default function LoadMoreAuto() {
  const [shown, setShown] = React.useState(12)
  const [status, setStatus] = React.useState<"idle" | "loading" | "error">("idle")
  const failed = React.useRef(false)

  function load() {
    setStatus("loading")
    setTimeout(() => {
      // The third part fails once, to show what that looks like.
      if (shown === 24 && !failed.current) {
        failed.current = true
        setStatus("error")
        return
      }
      setShown((now) => Math.min(total, now + 12))
      setStatus("idle")
    }, 900)
  }

  return (
    <div tabIndex={0} role="region" aria-label="Payments" className="relative h-72 w-full max-w-md overflow-y-auto rounded-xl bg-card text-sm shadow-raised ring-1 ring-foreground/10 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
      <ul className="divide-y">
        {Array.from({ length: shown }, (_, i) => row(i)).map((payment) => (
          <li key={payment.id} className="flex gap-3 px-3 py-2.5">
            <span className="font-mono text-xs/5 text-muted-foreground">{payment.id}</span>
            <span className="flex-1">{payment.name}</span>
            <span className="tabular-nums">{payment.amount}</span>
          </li>
        ))}
      </ul>
      <LoadMore auto ahead={40} className="px-3" status={shown === total ? "end" : status} shown={shown} total={total} onLoad={load} endLabel="That is all of June" />
    </div>
  )
}
