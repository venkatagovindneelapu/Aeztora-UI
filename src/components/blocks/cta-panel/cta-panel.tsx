"use client"

import * as React from "react"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { Invoice } from "./invoice"

const SAMPLE = "Tallow & Finch"

export function CtaPanel() {
  const [name, setName] = React.useState("")
  const [error, setError] = React.useState("")
  const [saved, setSaved] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!name.trim()) {
      setError("Type the name your customers know you by.")
      input.current?.focus()
      return
    }
    setSaved(true)
  }

  return (
    <section
      aria-labelledby="cta-title"
      className="w-full bg-background text-foreground"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-x-14 gap-y-10 overflow-hidden rounded-2xl bg-muted p-4 pt-10 ring-1 ring-foreground/5 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:py-0 lg:pr-12 lg:pl-14 dark:bg-card">
          <div className="px-2 sm:px-0 lg:py-14">
            <h2
              id="cta-title"
              className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              Your first invoice is nearly written
            </h2>
            <p className="mt-3 max-w-md text-base text-pretty text-muted-foreground">
              Paperweight sends invoices, chases the late ones and tells you who
              has paid. Free until you send your sixth.
            </p>

            <form
              noValidate
              onSubmit={submit}
              className="mt-8 grid max-w-md gap-2.5"
            >
              <Field data-invalid={error ? true : undefined}>
                <FieldLabel htmlFor="business">Your business name</FieldLabel>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    ref={input}
                    id="business"
                    size="lg"
                    name="organization"
                    autoComplete="organization"
                    maxLength={40}
                    placeholder={SAMPLE}
                    value={name}
                    aria-invalid={error ? true : undefined}
                    aria-describedby="business-note"
                    onChange={(event) => {
                      setName(event.target.value)
                      setError("")
                      setSaved(false)
                    }}
                    className="bg-background dark:bg-input/30"
                  />
                  <Button type="submit" size="lg" className="px-3.5">
                    Create this invoice
                    <ArrowRightIcon data-icon="inline-end" />
                  </Button>
                </div>
              </Field>
              <div id="business-note" className="min-h-5 text-sm">
                {error ? (
                  <FieldError>{error}</FieldError>
                ) : (
                  <p
                    role={saved ? "status" : undefined}
                    className="text-muted-foreground"
                  >
                    {saved
                      ? `Saved as a draft for ${name.trim()}. Next, add your customer.`
                      : "No card and no account until you press send."}
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* From 1024px the sheet runs off the bottom edge of the panel. */}
          <div className="lg:self-end lg:pt-14">
            <Invoice name={name.trim() || SAMPLE} ready={saved} />
          </div>
        </div>
      </div>
    </section>
  )
}
