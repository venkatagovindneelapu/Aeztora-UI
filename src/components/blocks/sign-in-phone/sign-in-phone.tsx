"use client"

import * as React from "react"
import { motion } from "motion/react"
import { MessageSquareTextIcon, WavesIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { brand, countries, group, sampleCode, trip } from "./data"
import { Digits } from "./digits"
import { KeyPad } from "./key-pad"

type Step = "number" | "code" | "in"
const WAIT = 30

export function SignInPhone() {
  const calm = useReducedMotion()
  const field = React.useRef<HTMLInputElement>(null)
  const [step, setStep] = React.useState<Step>("number")
  const [country, setCountry] = React.useState(countries[0])
  const [number, setNumber] = React.useState("")
  const [code, setCode] = React.useState("")
  const [problem, setProblem] = React.useState("")
  const [tries, setTries] = React.useState(0)
  const [wait, setWait] = React.useState(0)

  const size = country.groups.reduce((sum, part) => sum + part, 0)
  const value = step === "code" ? code : number
  const length = step === "code" ? 4 : size
  const ready = value.length === length
  const written = `${country.dial} ${group(number, country.groups).map((part) => part.join("")).join(" ")}`

  React.useEffect(() => {
    if (!wait) return
    const timer = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(timer)
  }, [wait])

  const check = (typed: string) => {
    if (typed === sampleCode) return setStep("in")
    setProblem("That is not the code. Look at the last message we sent.")
    setTries(tries + 1)
    setCode("")
  }

  const write = (text: string) => {
    const digits = text.replace(/\D/g, "").slice(0, length)
    setProblem("")
    if (step === "number") return setNumber(digits)
    setCode(digits)
    if (digits.length === 4) check(digits)
  }

  const go = () => {
    if (step === "code") return ready ? check(code) : setProblem("The code has four digits.")
    if (!ready) return setProblem(`A number in ${country.name} has ${size} digits. ${size - number.length} to go.`)
    setStep("code")
    setCode("")
    setWait(WAIT)
    field.current?.focus({ preventScroll: true })
  }

  const back = () => {
    setStep("number")
    setCode("")
    setProblem("")
  }

  return (
    <section className="flex min-h-svh w-full flex-col bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-2 font-medium">
            <WavesIcon className="size-5 text-brand" />
            {brand}
          </span>
          <a href="#email" className="rounded-sm text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
            Use email instead
          </a>
        </header>

        {/* The digits: a real field lies over the drawn ones, so typing, pasting and autofill all work. */}
        <div className="@container relative mt-10 border-b pb-6 has-focus-visible:border-ring sm:mt-14 sm:pb-8">
          {step === "in" ? (
            <p className="flex h-[1.1em] items-center text-[15cqw] sm:text-[10.6cqw] font-heading leading-none font-semibold tracking-tight tabular-nums">{trip.time}</p>
          ) : (
            // A new key after a wrong code, so the digits shake. The field stays, and with it the focus.
            <motion.div key={tries} animate={tries && step === "code" && !calm ? { x: [0, -14, 11, -7, 4, 0] } : undefined} transition={{ duration: 0.4 }} className="flex items-end gap-[0.3em] text-[15cqw] sm:text-[10.6cqw]">
              {step === "number" ? <span className="hidden h-[1.1em] items-center font-heading leading-none font-semibold tracking-tight text-muted-foreground tabular-nums sm:flex">{country.dial}</span> : null}
              <Digits groups={step === "number" ? group(number, country.groups) : group(code, [2, 2])} at={value.length} wrong={!!problem && !!tries && step === "code"} hint={step === "number" ? country.example : undefined} />
            </motion.div>
          )}
          {step !== "in" ? (
            <input
              ref={field}
              value={value}
              onChange={(event) => write(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && go()}
              inputMode="none"
              autoComplete={step === "code" ? "one-time-code" : "tel-national"}
              aria-label={step === "code" ? "Four-digit code" : "Phone number"}
              aria-describedby="phone-note"
              className="absolute inset-0 w-full cursor-text bg-transparent text-base text-transparent caret-transparent outline-none selection:bg-transparent"
            />
          ) : null}
        </div>

        <div className="grid flex-1 content-start gap-8 pt-6 sm:pt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <div className="flex min-w-0 flex-col items-start">
            {step === "number" ? (
              <>
                <h1 className="font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Your number is your ticket</h1>
                <p className="mt-2 max-w-sm text-pretty text-muted-foreground">We text you four digits. No password, and nothing to remember on the pier.</p>
                <div className="mt-5">
                  <Select
                    value={country.code}
                    items={countries.map((one) => ({ value: one.code, label: `${one.name} ${one.dial}` }))}
                    onValueChange={(next) => {
                      setCountry(countries.find((one) => one.code === next) ?? countries[0])
                      setNumber("")
                      setProblem("")
                    }}
                  >
                    <SelectTrigger size="lg" aria-label="Country">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((one) => (
                        <SelectItem key={one.code} value={one.code}>
                          {one.name} {one.dial}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            ) : step === "code" ? (
              <>
                <h1 className="font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Now the four digits we sent you</h1>
                <p className="mt-2 text-muted-foreground">
                  Sent to <span className="font-medium text-foreground tabular-nums">{written}</span>
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button variant="outline" size="lg" disabled={wait > 0} onClick={() => setWait(WAIT)}>
                    <span className="tabular-nums">{wait ? `New code in ${wait} s` : "Send a new code"}</span>
                  </Button>
                  <Button variant="ghost" size="lg" onClick={back}>
                    Change number
                  </Button>
                </div>
              </>
            ) : (
              <>
                <h1 className="font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl">You are in. This is your next boat</h1>
                <p className="mt-2 max-w-sm text-pretty text-muted-foreground">Show this page when you board. It works without a connection.</p>
                <Button variant="outline" size="lg" className="mt-5" onClick={() => { back(); setNumber("") }}>
                  Sign out
                </Button>
              </>
            )}
            <p id="phone-note" aria-live="polite" className="mt-5 min-h-5 text-sm text-destructive">{problem}</p>

            {step === "code" ? (
              // Only for trying the block. In your product this message is on the person's own phone.
              <motion.div initial={calm ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 26 }} className="mt-auto flex w-full max-w-sm items-start gap-3 rounded-lg border bg-card p-3 text-sm shadow-floating">
                <MessageSquareTextIcon className="mt-0.5 size-4 shrink-0 text-brand" />
                <span className="min-w-0">
                  <span className="flex justify-between gap-2 text-xs text-muted-foreground"><span>Messages, preview</span><span>now</span></span>
                  <span className="mt-0.5 block">{sampleCode} is your {brand} code. We never call to ask for it.</span>
                </span>
              </motion.div>
            ) : null}
          </div>

          {step === "in" ? (
            <dl className="grid content-start gap-px border bg-border sm:grid-cols-2">
              {[["To", trip.to], ["From", trip.pier], ["Booked", trip.seats], ["Ticket", "TW 4071 88"]].map(([label, text]) => (
                <div key={label} className="bg-background p-4 sm:p-6">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="mt-1 font-heading text-lg font-medium sm:text-xl">{text}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <KeyPad onDigit={(digit) => write(value + digit)} onDelete={() => write(value.slice(0, -1))} onGo={go} goLabel={step === "code" ? "Sign in" : "Text me"} ready={ready} />
          )}
        </div>
      </div>
    </section>
  )
}
