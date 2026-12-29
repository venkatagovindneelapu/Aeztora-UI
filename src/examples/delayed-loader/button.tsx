"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { useDelayedLoading } from "@/components/ui/delayed-loader"
import { Spinner } from "@/components/ui/spinner"

function Vote({ name, ms }: { name: string; ms: number }) {
  const [votes, setVotes] = React.useState(ms / 10)
  const [busy, setBusy] = React.useState(false)
  const showBusy = useDelayedLoading(busy)

  function vote() {
    setBusy(true)
    setTimeout(() => {
      setVotes((now) => now + 1)
      setBusy(false)
    }, ms)
  }

  return (
    <li className="flex items-center gap-3 p-3">
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{name}</span>
        <span className="block text-muted-foreground tabular-nums">{`${votes} votes, server takes ${ms} ms`}</span>
      </span>
      <Button variant="outline" aria-label={`Vote for ${name}`} aria-busy={busy} onClick={busy ? undefined : vote} className="w-20">
        {showBusy ? <Spinner /> : "Vote"}
      </Button>
    </li>
  )
}

export default function DelayedLoaderButton() {
  return (
    <ul className="w-full max-w-sm divide-y rounded-xl bg-card text-sm shadow-raised ring-1 ring-foreground/10">
      <Vote name="Longer opening hours" ms={180} />
      <Vote name="A second bike rack" ms={1400} />
    </ul>
  )
}
