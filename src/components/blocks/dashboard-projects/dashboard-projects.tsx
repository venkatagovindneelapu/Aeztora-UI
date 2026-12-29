"use client"

import * as React from "react"

import { initialPeople, initialRisks, initialTracks, type Risk } from "./data"
import { Risks } from "./risks"
import { dayLabel, daysFromToday, isLate } from "./time"
import { Timeline } from "./timeline"
import { Workload } from "./workload"

export function DashboardProjects() {
  const [tracks, setTracks] = React.useState(initialTracks)
  const [people, setPeople] = React.useState(initialPeople)
  const [risks, setRisks] = React.useState(initialRisks)

  const milestones = tracks
    .flatMap((track) => track.milestones)
    .sort((a, b) => a.day.localeCompare(b.day))
  const done = milestones.filter((item) => item.done).length
  const late = milestones.filter(isLate)
  const last = milestones[milestones.length - 1]
  const next = milestones.find((item) => !item.done && !isLate(item))

  function setDone(id: string, value: boolean) {
    setTracks((current) =>
      current.map((track) => ({
        ...track,
        milestones: track.milestones.map((item) =>
          item.id === id ? { ...item, done: value } : item
        ),
      }))
    )
  }

  /** Moves the hours that don't fit into the week after. */
  function shift(id: string, week: number) {
    setPeople((current) =>
      current.map((person) => {
        if (person.id !== id) return person
        const over = person.booked[week] - person.hours
        return {
          ...person,
          booked: person.booked.map((hours, i) =>
            i === week ? hours - over : i === week + 1 ? hours + over : hours
          ),
        }
      })
    )
  }

  const addRisk = (risk: Omit<Risk, "id">) =>
    setRisks((current) => [...current, { ...risk, id: `r${current.length + 1}` }])

  const closeRisk = (id: string, closed: boolean) =>
    setRisks((current) =>
      current.map((risk) => (risk.id === id ? { ...risk, closed } : risk))
    )

  return (
    <div className="min-h-svh w-full bg-background text-foreground">
      <div className="mx-auto grid max-w-[90rem] gap-4 px-4 py-6 sm:px-6">
        <header className="grid gap-x-10 gap-y-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              Fennel One, the cargo bike
            </h1>
            <p className="mt-1 max-w-xl text-sm text-pretty text-muted-foreground">
              {last.done
                ? `${last.name} is done. `
                : `${last.name} is on ${dayLabel(last.day)}, in ${Math.round(daysFromToday(last.day) / 7)} weeks. `}
              {late.length ? (
                <span className="text-destructive">
                  {late.length === 1
                    ? `${late[0].name} is ${-daysFromToday(late[0].day)} days late.`
                    : `${late.length} milestones are late.`}
                </span>
              ) : (
                "Nothing is late."
              )}
            </p>
          </div>
          <dl className="flex gap-8 text-sm">
            <div>
              <dt className="text-muted-foreground">Milestones done</dt>
              <dd className="mt-0.5 font-medium">
                {done} of {milestones.length}
              </dd>
            </div>
            {next ? (
              <div>
                <dt className="text-muted-foreground">Next one</dt>
                <dd className="mt-0.5 font-medium">
                  {next.name}, {dayLabel(next.day)}
                </dd>
              </div>
            ) : null}
          </dl>
        </header>

        <Timeline tracks={tracks} onDone={setDone} />

        <div className="grid gap-4 xl:grid-cols-2">
          <Workload people={people} onShift={shift} />
          <Risks
            risks={risks}
            owners={people.map((person) => person.name)}
            onAdd={addRisk}
            onClose={closeRisk}
          />
        </div>
      </div>
    </div>
  )
}
