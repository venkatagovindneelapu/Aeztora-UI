"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facePhoto } from "@/lib/sample-photos"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Tray,
  TrayAction,
  TrayFooter,
  TrayHeader,
  TraySheet,
  TrayTitle,
} from "@/components/ui/tray"
import { cn } from "@/lib/utils"

import { weeks, type Person } from "./data"
import { dayLabel } from "./time"

/** Four even steps of one colour. Too much is a state, so it gets its own colour and a mark. */
function tone(load: number) {
  if (load > 1) return "bg-destructive/12 font-medium text-destructive dark:bg-destructive/20"
  if (load > 0.85) return "bg-chart-1/35 dark:bg-chart-1/50"
  if (load > 0.6) return "bg-chart-1/20 dark:bg-chart-1/32"
  if (load > 0.35) return "bg-chart-1/10 dark:bg-chart-1/18"
  return "bg-foreground/4"
}

function Cell({
  person,
  week,
  onShift,
}: {
  person: Person
  week: number
  onShift: () => void
}) {
  const booked = person.booked[week]
  const over = booked - person.hours
  const last = week === weeks.length - 1

  return (
    <Popover>
      <PopoverTrigger
        aria-label={`${person.name}, week of ${dayLabel(weeks[week])}: ${booked} of ${person.hours} hours`}
        className={cn(
          "flex h-9 w-full items-center justify-center rounded-md text-sm tabular-nums outline-none hover:ring-1 hover:ring-foreground/25 hover:ring-inset focus-visible:ring-3 focus-visible:ring-ring/50 aria-expanded:ring-1 aria-expanded:ring-foreground/40 aria-expanded:ring-inset xl:h-10",
          tone(booked / person.hours)
        )}
      >
        {booked}
        {over > 0 ? <span aria-hidden>!</span> : null}
      </PopoverTrigger>
      <PopoverContent className="w-60">
        <PopoverHeader>
          <PopoverTitle>{person.name}</PopoverTitle>
          <PopoverDescription>
            {booked} of {person.hours} hours in the week of{" "}
            {dayLabel(weeks[week])}.{" "}
            {over > 0
              ? `That is ${over} too many.`
              : over === 0
                ? "The week is full."
                : `${-over} hours are free.`}
          </PopoverDescription>
        </PopoverHeader>
        {over > 0 && !last ? (
          <Button variant="outline" size="sm" onClick={onShift}>
            Move {over} hours to next week
          </Button>
        ) : null}
      </PopoverContent>
    </Popover>
  )
}

export function Workload({
  people,
  onShift,
}: {
  people: Person[]
  onShift: (id: string, week: number) => void
}) {
  const over = people.filter((person) =>
    person.booked.some((hours) => hours > person.hours)
  ).length

  return (
    <Tray className="[--tray-inset:--spacing(4)]">
      <TrayHeader>
        <TrayTitle>
          <h2>Workload</h2>
        </TrayTitle>
        <TrayAction className="text-xs text-muted-foreground">
          {over
            ? `${over} ${over === 1 ? "person is" : "people are"} overbooked`
            : "Nobody is overbooked"}
        </TrayAction>
      </TrayHeader>
      <TraySheet className="flex-1 px-2 py-2 sm:px-3">
        <table className="w-full table-fixed border-separate border-spacing-0.5 xl:border-spacing-1">
          <caption className="sr-only">Hours booked per person per week</caption>
          <thead>
            <tr className="text-xs text-muted-foreground">
              <th scope="col" className="w-12 px-1 text-left font-normal sm:w-40">
                <span className="max-sm:sr-only">Hours booked</span>
              </th>
              {weeks.map((week) => (
                <th key={week} scope="col" className="h-7 font-normal">
                  {dayLabel(week)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {people.map((person) => (
              <tr key={person.id}>
                <th scope="row" className="px-1 text-left font-normal">
                  <span className="flex items-center gap-2.5">
                    <Avatar size="sm">
                      <AvatarImage src={facePhoto(person.name)} alt="" />
                      <AvatarFallback className="text-[0.625rem]">
                        {person.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="grid min-w-0 leading-tight max-sm:sr-only">
                      <span className="truncate font-medium">{person.name}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {person.role}
                      </span>
                    </span>
                  </span>
                </th>
                {weeks.map((week, i) => (
                  <td key={week} className="p-0">
                    <Cell
                      person={person}
                      week={i}
                      onShift={() => onShift(person.id, i)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </TraySheet>
      <TrayFooter className="gap-2">
        <span>Light</span>
        <span aria-hidden className="flex gap-0.5">
          {[0.2, 0.5, 0.8, 1].map((load) => (
            <span key={load} className={cn("h-3 w-5 rounded-xs", tone(load))} />
          ))}
        </span>
        <span>Full</span>
        <span className="ml-auto">! too many hours</span>
      </TrayFooter>
    </Tray>
  )
}
