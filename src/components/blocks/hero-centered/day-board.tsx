"use client"

import * as React from "react"
import { CheckIcon, Undo2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tray,
  TrayAction,
  TrayDescription,
  TrayFooter,
  TrayHeader,
  TraySheet,
  TrayTitle,
} from "@/components/ui/tray"

import { clock, openSlots, planned, technicians, waiting, type Visit } from "./data"
import { Timeline } from "./timeline"
import { WaitingList } from "./waiting-list"

/** A working piece of the product: pick a waiting job, then one of the gaps it fits in. */
export function DayBoard() {
  const [visits, setVisits] = React.useState<Visit[]>(planned)
  const [picked, setPicked] = React.useState<string | undefined>(waiting[0].id)
  const [placed, setPlaced] = React.useState<Visit>()

  const left = waiting.filter((job) => !visits.some((v) => v.id === job.id))
  const job = left.find((item) => item.id === picked)
  const slots = job ? openSlots(job, visits) : []

  function place(technician: string, start: number) {
    if (!job) return
    const visit = { ...job, technician, start }
    setVisits((all) => [...all, visit])
    setPlaced(visit)
    setPicked(left.find((item) => item.id !== job.id)?.id)
  }

  function undo() {
    if (!placed) return
    setVisits((all) => all.filter((visit) => visit.id !== placed.id))
    setPicked(placed.id)
    setPlaced(undefined)
  }

  const name = technicians.find((t) => t.id === placed?.technician)?.name

  return (
    <Tray className="mx-auto mt-14 max-w-6xl shadow-floating sm:mt-16">
      <TrayHeader>
        <TrayTitle>Tuesday 14 October</TrayTitle>
        <TrayDescription className="max-sm:hidden">
          {visits.length} jobs planned
        </TrayDescription>
        <TrayAction className="text-muted-foreground tabular-nums">
          {left.length ? `${left.length} waiting` : "Nothing waiting"}
        </TrayAction>
      </TrayHeader>
      <TraySheet className="grid overflow-hidden p-0 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <WaitingList jobs={left} picked={picked} onPick={setPicked} />
        <Timeline visits={visits} job={job} slots={slots} onPlace={place} />
      </TraySheet>
      <TrayFooter role="status" className="min-h-9">
        {placed ? (
          <>
            <CheckIcon className="size-3.5 shrink-0 text-success" aria-hidden />
            <span className="min-w-0 text-pretty">
              Text sent to {placed.customer}: {name?.split(" ")[0]} arrives at{" "}
              {clock(placed.start)}
            </span>
            <TrayAction>
              <Button variant="ghost" size="xs" onClick={undo}>
                <Undo2Icon data-icon="inline-start" />
                Undo
              </Button>
            </TrayAction>
          </>
        ) : job ? (
          <span className="min-w-0 text-pretty">
            {slots.length} gaps fit “{job.title}”. Pick one to book it.
          </span>
        ) : (
          "Pick a waiting job to see where it fits."
        )}
      </TrayFooter>
    </Tray>
  )
}
