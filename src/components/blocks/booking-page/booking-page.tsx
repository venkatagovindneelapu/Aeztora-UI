"use client"

import * as React from "react"
import { format } from "date-fns"

import { Confirmed } from "./confirmed"
import { clock, money, noDetails, shop, timesOn, type Booking, type Service } from "./data"
import { DetailsStep } from "./details-step"
import { ServiceStep } from "./service-step"
import { Step } from "./step"
import { Ticket } from "./ticket"
import { TimeStep } from "./time-step"

type StepId = "service" | "time" | "details" | "booked"
const order: StepId[] = ["service", "time", "details", "booked"]

export function BookingPage() {
  const [step, setStep] = React.useState<StepId>("service")
  const [booking, setBooking] = React.useState<Booking>({ details: noDetails })
  const [preview, setPreview] = React.useState<Service>()
  const { service, day, time, details } = booking

  const change = (part: Partial<Booking>) => setBooking((now) => ({ ...now, ...part }))
  const stateOf = (id: StepId, filled: boolean) =>
    id === step ? "now" : order.indexOf(id) < order.indexOf(step) || filled ? "done" : "next"

  function choose(next: Service) {
    // A longer job may not fit in the old time any more.
    const fits = day && time !== undefined && timesOn(day, next.minutes).includes(time)
    change({ service: next, ...(fits ? {} : { day: undefined, time: undefined }) })
    setPreview(undefined)
    setStep(fits ? "details" : "time")
  }

  const timed = day && time !== undefined
  const ticket = (
    <Ticket
      booking={booking}
      parts={(preview ?? service)?.parts ?? []}
      code={step === "booked" ? "TW-4817" : undefined}
      className="[--page:var(--sheet)] lg:sticky lg:top-8"
    />
  )

  return (
    <div className="min-h-svh w-full bg-background text-foreground [--sheet:var(--background)]">
      <header className="mx-auto flex max-w-6xl items-center gap-2.5 px-4 pt-5 sm:px-8">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <svg viewBox="0 0 20 20" aria-hidden className="size-5 fill-none stroke-current stroke-[1.75]">
            <circle cx="10" cy="10" r="7" />
            <path d="M10 3v14M4 6.5l12 7M16 6.5l-12 7" strokeWidth="1" />
          </svg>
        </span>
        <p className="font-semibold">{shop.name}</p>
        <p className="ml-auto text-sm text-muted-foreground max-sm:hidden">Open Monday to Saturday, closed Wednesday</p>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 pt-8 pb-12 sm:px-8 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12 lg:pb-16">
        <div className="min-w-0">
          {step === "booked" ? (
            <Confirmed
              booking={booking}
              onChangeTime={() => setStep("time")}
              onRestart={() => {
                setBooking({ details: { ...details, bike: "", note: "" } })
                setStep("service")
              }}
            />
          ) : (
            <>
              <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                What does your bike need?
              </h1>
              <p className="mt-2 max-w-lg text-pretty text-muted-foreground">
                Book a bench, not a queue. Leave it in the morning, ride it home the same day.
              </p>
              <div className="mt-7 grid gap-1 rounded-xl bg-muted p-1 ring-1 ring-foreground/5">
                <Step
                  number={1}
                  title="Job"
                  state={stateOf("service", Boolean(service))}
                  summary={service ? `${service.name}, ${money(service.price)}` : null}
                  onChange={() => setStep("service")}
                >
                  <ServiceStep chosen={service?.id} onPreview={setPreview} onChoose={choose} />
                </Step>
                <Step
                  number={2}
                  title="Day and time"
                  state={stateOf("time", Boolean(timed))}
                  summary={timed ? `${format(day.date, "EEE, MMM d")} at ${clock(time)}` : null}
                  onChange={() => setStep("time")}
                >
                  {service ? (
                    <TimeStep
                      service={service}
                      day={day}
                      time={time}
                      onChoose={(nextDay, nextTime) => {
                        change({ day: nextDay, time: nextTime })
                        setStep("details")
                      }}
                    />
                  ) : null}
                </Step>
                <Step number={3} title="Your details" state={stateOf("details", false)}>
                  <DetailsStep
                    details={details}
                    onChange={(next) => change({ details: next })}
                    onSubmit={() => setStep("booked")}
                  />
                </Step>
              </div>
            </>
          )}
        </div>
        <div>{ticket}</div>
      </main>
    </div>
  )
}
