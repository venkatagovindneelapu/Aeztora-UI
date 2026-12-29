"use client"

import { Status } from "@/components/ui/status"

import { useOpenNow } from "./opening-hours"
import { StreetMap } from "./street-map"

const link =
  "rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"

export function OtherWays() {
  const state = useOpenNow()

  return (
    <div className="grid gap-6 text-sm sm:max-lg:grid-cols-2">
      <dl className="self-start divide-y border-y">
        <div className="grid grid-cols-[5rem_1fr] gap-4 py-4">
          <dt className="text-muted-foreground">Call</dt>
          <dd>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <a href="tel:+441632960177" className={link}>
                01632 960177
              </a>
              {state ? (
                <Status
                  size="sm"
                  variant={state === "open" ? "success" : "neutral"}
                  hollow={state === "closed"}
                >
                  {state === "open" ? "Open now" : "Closed now"}
                </Status>
              ) : null}
            </div>
            <p className="mt-0.5 text-muted-foreground">
              Monday to Friday, 9 to 5
            </p>
          </dd>
        </div>
        <div className="grid grid-cols-[5rem_1fr] gap-4 py-4">
          <dt className="text-muted-foreground">Write</dt>
          <dd>
            <a href="mailto:hello@tilewright.example" className={link}>
              hello@tilewright.example
            </a>
            <p className="mt-0.5 text-muted-foreground">
              Good for photos and floor plans
            </p>
          </dd>
        </div>
        <div className="grid grid-cols-[5rem_1fr] gap-4 py-4">
          <dt className="text-muted-foreground">Visit</dt>
          <dd>
            <a href="#" className={link}>
              18 Tannery Row, Durham
            </a>
            <p className="mt-0.5 text-pretty text-muted-foreground">
              The kiln is open to visitors on Saturdays, 10 to 2. No need to
              book.
            </p>
          </dd>
        </div>
      </dl>
      <div className="self-start overflow-hidden rounded-xl ring-1 ring-foreground/10">
        <StreetMap />
      </div>
    </div>
  )
}
