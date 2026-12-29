"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { DelayedLoader } from "@/components/ui/delayed-loader"
import { SkeletonText } from "@/components/ui/skeleton"

const DELAY = 300
const MINIMUM = 700
const waits = [
  { ms: 150, name: "150 ms", says: "Too short to notice. Nothing flickers." },
  { ms: 450, name: "450 ms", says: "Shown for 700 ms, long enough to read." },
  { ms: 1800, name: "1.8 s", says: "Shown until the answer is there." },
]
// Three answers of the server, one after the other.
const answers = [
  [["10:20", "Skarholmen", "Pier 3"], ["10:45", "Lilla Vik", "Pier 1"], ["11:10", "Norra Udden", "Pier 3"]],
  [["10:45", "Lilla Vik", "Pier 1"], ["11:10", "Norra Udden", "Pier 2"], ["11:30", "Skarholmen", "Pier 3"]],
  [["11:10", "Norra Udden", "Pier 2"], ["11:30", "Skarholmen", "Pier 3"], ["12:05", "Lilla Vik", "Pier 1"]],
]
const share = (ms: number) => `${(ms / 1800) * 100}%`

export default function DelayedLoaderDemo() {
  const [picked, setPicked] = React.useState(2)
  const [loading, setLoading] = React.useState(false)
  const [answer, setAnswer] = React.useState(0)
  const { ms, says } = waits[picked]
  const shownFor = ms > DELAY ? Math.max(MINIMUM, ms - DELAY) : 0
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)

  function ask(i: number) {
    clearTimeout(timer.current)
    setPicked(i)
    setLoading(true)
    timer.current = setTimeout(() => {
      setAnswer((now) => (now + 1) % answers.length)
      setLoading(false)
    }, waits[i].ms)
  }

  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl bg-card text-sm shadow-raised ring-1 ring-foreground/10">
      <div className="flex flex-wrap items-center gap-1.5 border-b p-2 pl-3">
        <span className="mr-auto font-heading font-medium">Boats, answer in</span>
        {waits.map((wait, i) => (
          <Button key={wait.name} size="sm" variant={i === picked ? "secondary" : "ghost"} aria-pressed={i === picked} onClick={() => ask(i)}>
            {wait.name}
          </Button>
        ))}
      </div>
      <DelayedLoader
        loading={loading}
        delay={DELAY}
        minimum={MINIMUM}
        label="Loading boats"
        fallback={
          <div className="divide-y">
            {answers[answer].map(([at]) => (
              <div key={at} className="flex gap-4 px-3 py-2">
                <SkeletonText className="w-10" />
                <SkeletonText className="max-w-32" />
              </div>
            ))}
          </div>
        }
      >
        <ul className="divide-y">
          {answers[answer].map(([at, to, pier]) => (
            <li key={at} className="flex gap-4 px-3 py-2">
              <span className="w-10 font-medium tabular-nums">{at}</span>
              <span className="flex-1">{to}</span>
              <span className="text-muted-foreground">{pier}</span>
            </li>
          ))}
        </ul>
      </DelayedLoader>
      <div className="flex flex-col gap-2 border-t bg-muted/40 p-3 text-xs">
        <div className="grid grid-cols-[4rem_1fr] items-center gap-x-3 gap-y-1.5 text-muted-foreground">
          <span>Request</span>
          <span className="h-2 bg-foreground/35" style={{ width: share(ms) }} />
          <span>You see</span>
          <span className="h-2">{shownFor ? <span className="block h-full bg-brand" style={{ width: share(shownFor), marginLeft: share(DELAY) }} /> : <span className="block h-full w-px bg-foreground/35" />}</span>
        </div>
        <p>{says}</p>
      </div>
    </div>
  )
}
