"use client"

import * as React from "react"
import { PlayIcon, SquareIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { firstPieces, firstSecond, jobOf, jobs, long, running, stretches } from "./data"
import { PiecePanel } from "./piece-panel"
import { Tape } from "./tape"

export function TimeTape() {
  const [pieces, setPieces] = React.useState(firstPieces)
  const [second, setSecond] = React.useState(firstSecond)
  const [picked, setPicked] = React.useState("hole-717")
  // The tape counts in minutes, the clock in seconds.
  const [offset, setOffset] = React.useState(0)
  const live = pieces.find((piece) => piece.to === null)
  const now = Math.floor(second / 60)
  const list = stretches(pieces, now)
  const item = list.find((one) => one.id === picked) ?? list.find((one) => !one.job) ?? list[0]

  React.useEffect(() => {
    const timer = setInterval(() => setSecond((n) => n + 1), 1000)
    return () => clearInterval(timer)
  }, [])

  const lost = list.filter((one) => !one.job).reduce((sum, one) => sum + one.to - one.from, 0)
  const spent = (id: string) => list.filter((one) => one.job === id).reduce((sum, one) => sum + one.to - one.from, 0)
  const money = jobs.reduce((sum, job) => sum + (spent(job.id) / 60) * job.rate, 0)
  const most = Math.max(60, ...jobs.map((job) => spent(job.id)))

  const stop = () => setPieces(pieces.flatMap((piece) => (piece.to === null ? (now > piece.from ? [{ ...piece, to: now }] : []) : [piece])))
  function start(job: string) {
    const id = `run-${second}`
    setPieces([...pieces.flatMap((piece) => (piece.to === null ? (now > piece.from ? [{ ...piece, to: now }] : []) : [piece])), { id, job, from: now, to: null }])
    setPicked(id)
    setOffset(second % 60)
  }
  function setJob(job: string) {
    if (item.job) return setPieces(pieces.map((piece) => (piece.id === item.id ? { ...piece, job } : piece)))
    const id = `new-${item.from}`
    setPieces([...pieces, { id, job, from: item.from, to: item.to }])
    setPicked(id)
  }
  /** Moves one end by five minutes. It stops at the next piece. */
  function edge(side: "from" | "to", by: number) {
    const others = pieces.filter((piece) => piece.id !== item.id)
    const floor = Math.max(480, ...others.filter((piece) => (piece.to ?? now) <= item.from).map((piece) => piece.to ?? now))
    const roof = Math.min(now, ...others.filter((piece) => piece.from >= item.to).map((piece) => piece.from))
    const value = side === "from" ? Math.min(item.to - 5, Math.max(floor, item.from + by)) : Math.max(item.from + 5, Math.min(roof, item.to + by))
    if (side === "from" ? value >= floor : value <= roof) setPieces(pieces.map((piece) => (piece.id === item.id ? { ...piece, [side]: value } : piece)))
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <span aria-hidden className={cn("size-2 rounded-full", live ? "bg-brand" : "bg-foreground/30")} />
            {live ? jobOf(live.job).name : "Nothing is running"}
          </p>
          <h2 className="mt-1 font-heading text-6xl leading-none font-semibold tracking-tight tabular-nums sm:text-8xl">
            <span className="sr-only">Time on this job </span>
            {running(live ? Math.max(0, second - live.from * 60 - offset) : 0)}
          </h2>
        </div>
        <div className="flex items-end gap-6 sm:gap-10">
          <dl className="flex gap-6 text-sm sm:gap-8">
            <div>
              <dt className="text-muted-foreground">Earned today</dt>
              <dd className="text-2xl font-semibold tabular-nums">€{Math.floor(money)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Not written down</dt>
              <dd className={cn("text-2xl font-semibold whitespace-nowrap tabular-nums", lost ? "text-warning" : "text-success")}>{lost ? long(lost) : "Nothing"}</dd>
            </div>
          </dl>
          {live ? (
            <Button size="lg" onClick={stop}>
              <SquareIcon data-icon="inline-start" className="fill-current" />
              Stop
            </Button>
          ) : null}
        </div>
      </div>

      <div className="mt-12">
        <Tape list={list} now={now} picked={item.id} onPick={setPicked} />
      </div>

      <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <PiecePanel
          item={item}
          onJob={setJob}
          onEdge={edge}
          onRemove={() => {
            setPieces(pieces.filter((piece) => piece.id !== item.id))
            setPicked("")
          }}
        />
        <ul className="divide-y border-y">
          {jobs.map((job) => {
            const minutes = spent(job.id)
            const on = live?.job === job.id
            return (
              <li key={job.id} className="flex items-center gap-4 py-2.5 text-sm">
                <Button variant={on ? "default" : "outline"} size="icon" aria-label={on ? `Stop ${job.name}` : `Start ${job.name}`} onClick={() => (on ? stop() : start(job.id))}>
                  {on ? <SquareIcon className="fill-current" /> : <PlayIcon className="fill-current" />}
                </Button>
                <span className="w-40 min-w-0 shrink-0">
                  <span className="block truncate font-medium">{job.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">{job.client}</span>
                </span>
                <span aria-hidden className="relative hidden h-3 flex-1 overflow-hidden bg-muted/60 sm:block">
                  <span className={cn("absolute inset-0 origin-left transition-transform duration-300 motion-reduce:transition-none", job.fill)} style={{ transform: `scaleX(${minutes / most})` }} />
                </span>
                <span className="ml-auto w-20 text-right tabular-nums">{minutes ? long(minutes) : "None"}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
