"use client"

import * as React from "react"
import { LayoutGroup } from "motion/react"
import { CarFrontIcon, ClockIcon, MapPinIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { Car, Rider } from "./car"
import { firstCars, waitingAtFirst, you, yourCar } from "./data"

const counts = ["Everybody has a seat", "One person has no lift yet", "Two people have no lift yet", "Three people have no lift yet", "Four people have no lift yet", "Five people have no lift yet"]

export function GroupCarShare() {
  const [cars, setCars] = React.useState(firstCars)
  const [waiting, setWaiting] = React.useState(waitingAtFirst)
  const [picked, setPicked] = React.useState<string | null>(you)
  const driving = cars.some((car) => car.id === "yours")

  const seat = (carId: string, index: number, name: string | null) => (list: typeof cars) =>
    list.map((car) => (car.id === carId ? { ...car, riders: car.riders.map((rider, i) => (i === index ? name : rider)) } : car))

  function sit(carId: string, index: number) {
    if (!picked) return
    setCars(seat(carId, index, picked))
    const rest = waiting.filter((name) => name !== picked)
    setWaiting(rest)
    setPicked(rest[0] ?? null)
  }

  function leave(carId: string, index: number) {
    const name = cars.find((car) => car.id === carId)!.riders[index]!
    setCars(seat(carId, index, null))
    setWaiting([...waiting, name])
    setPicked(name)
  }

  function offer() {
    // You may already sit in somebody else's car. Then you get out first.
    const out = cars.map((car) => ({ ...car, riders: car.riders.map((rider) => (rider === you ? null : rider)) }))
    const rest = waiting.filter((name) => name !== you)
    setCars([...out, yourCar])
    setWaiting(rest)
    if (picked === you) setPicked(rest[0] ?? null)
  }

  function takeBack() {
    const mine = cars.find((car) => car.id === "yours")!
    const back = [you, ...mine.riders.filter((name): name is string => !!name)]
    setCars(cars.filter((car) => car.id !== "yours"))
    setWaiting([...waiting, ...back])
    setPicked(you)
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <LayoutGroup>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <p className="text-muted-foreground">Ridge Choir, weekend at Tarn House, 14 to 16 May</p>
            <h2 className="mt-1 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl" aria-live="polite">{counts[waiting.length] ?? "Many people have no lift yet"}</h2>
          </div>
          <Button variant="outline" size="lg" onClick={driving ? takeBack : offer}>
            <CarFrontIcon />
            {driving ? "I am not driving after all" : "I can drive"}
          </Button>
        </div>

        <div className="mt-8 flex min-h-26 flex-wrap items-center gap-x-2 gap-y-3 border-y border-dashed py-4">
          <p className="mr-4 w-40 text-sm text-muted-foreground max-sm:w-full">{waiting.length ? "Pick somebody, then press a free seat." : "Nobody is left at the bus stop. Press a face to let them out."}</p>
          {waiting.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={picked === name}
              onClick={() => setPicked(name)}
              className={cn("flex w-16 flex-col items-center gap-1.5 rounded-lg py-2 text-xs outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50", picked === name ? "bg-muted font-medium" : "text-muted-foreground")}
            >
              <Rider name={name} />
              {name === you ? "You" : name}
            </button>
          ))}
        </div>

        <ul className={cn("mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-3", driving && "sm:grid-cols-2 lg:grid-cols-4")}>
          {cars.map((car) => {
            const free = car.riders.filter((rider) => !rider).length
            return (
              <li key={car.id} className="flex flex-col">
                <div className="flex flex-1 items-end">
                  <Car car={car} picked={picked} onSit={(index) => sit(car.id, index)} onLeave={(index) => leave(car.id, index)} />
                </div>
                <div className="mt-6 border-t pt-4">
                  <h3 className="flex items-baseline justify-between gap-3 font-heading text-lg font-semibold tracking-tight">
                    {car.name}
                    <span className={cn("text-sm font-medium", free ? "text-success" : "text-muted-foreground")}>{free ? `${free} free` : "Full"}</span>
                  </h3>
                  <p className="mt-2 flex items-center gap-2 text-sm">
                    <ClockIcon className="size-4 text-muted-foreground" />
                    {car.leaves}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-sm">
                    <MapPinIcon className="size-4 text-muted-foreground" />
                    {car.from}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{car.note}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </LayoutGroup>
    </section>
  )
}
