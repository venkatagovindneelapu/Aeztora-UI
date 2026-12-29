"use client"

import * as React from "react"

import { TRIPS, type Trip } from "./data"
import { TripRow } from "./trip-row"

/** Where you have been. A stay without a review opens into a short form, right where it stands. */
export function TripPastReviews() {
  const [trips, setTrips] = React.useState<Trip[]>(TRIPS)
  const [open, setOpen] = React.useState<string | null>("red-pine")
  const nights = trips.reduce((sum, trip) => sum + trip.nights, 0)
  const waiting = trips.filter((trip) => !trip.review).length

  return (
    <section className="w-full bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-t py-12 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Where you have been</h2>
            <p aria-live="polite" className="text-sm text-muted-foreground tabular-nums">
              {trips.length} stays, {nights} nights. {waiting ? `${waiting} still waiting for your words.` : "All of them reviewed, thank you."}
            </p>
          </div>
          <ul className="mt-6 divide-y border-y">
            {trips.map((trip) => (
              <li key={trip.id}>
                <TripRow
                  trip={trip}
                  open={open === trip.id && !trip.review}
                  onOpenChange={(next) => setOpen(next ? trip.id : null)}
                  onReview={(review) => {
                    setTrips((all) => all.map((item) => (item.id === trip.id ? { ...item, review } : item)))
                    setOpen(null)
                  }}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
