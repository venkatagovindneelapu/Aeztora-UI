"use client"

import * as React from "react"
import { ArrowRightIcon } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { PersonCell } from "./person-cell"
import { people, roles, teams, type Team } from "./team"
import { useMinute } from "./use-minute"

export function TeamGrid() {
  const [team, setTeam] = React.useState<Team | "all">("all")
  const minute = useMinute()
  const shown = people.filter((person) => team === "all" || person.team === team)

  return (
    <section
      aria-labelledby="team-title"
      className="w-full bg-background text-foreground"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2
              id="team-title"
              className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              The eleven people who draw your map
            </h2>
            <p className="mt-3 text-base text-pretty text-muted-foreground">
              Overland is made by people who walk. We work from eight cities, so
              somebody is awake when you are lost.
            </p>
          </div>
          <ToggleGroup
            variant="tray"
            required
            aria-label="Team"
            value={[team]}
            onValueChange={(value) => setTeam(value[0] as Team | "all")}
          >
            {teams.map((item) => (
              <ToggleGroupItem key={item.id} value={item.id}>
                {item.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <ul
          aria-label="People"
          className="mt-10 grid border-l sm:grid-cols-2 lg:grid-cols-4"
        >
          {shown.map((person) => (
            <PersonCell key={person.name} person={person} minute={minute} />
          ))}
        </ul>

        <div className="mt-14 grid gap-y-4 lg:grid-cols-4">
          <h3 className="text-lg font-semibold tracking-tight">
            We need two more
          </h3>
          <ul className="border-t lg:col-span-3">
            {roles.map((role) => (
              <li key={role.title} className="border-b">
                <a
                  href="#"
                  className="group flex items-center justify-between gap-6 rounded-md py-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span>
                    <span className="block font-medium underline-offset-4 group-hover:underline">
                      {role.title}
                    </span>
                    <span className="mt-0.5 block text-sm text-pretty text-muted-foreground">
                      {role.detail}
                    </span>
                  </span>
                  <ArrowRightIcon
                    aria-hidden
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
