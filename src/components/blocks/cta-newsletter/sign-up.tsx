"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { checkEmail, type EmailCheck } from "./check-email"

const inlineButton =
  "rounded-sm font-medium text-foreground underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

export function SignUp() {
  const [email, setEmail] = React.useState("")
  const [result, setResult] = React.useState<EmailCheck>({})
  const [sentTo, setSentTo] = React.useState("")
  // The address someone insisted on after we suggested another.
  const [kept, setKept] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)

  const send = (address: string, insist = false) => {
    const next = checkEmail(address)
    if (next.error || (next.suggestion && !insist && kept !== address)) {
      setResult(next)
      if (next.suggestion) setKept(address)
      input.current?.focus()
      return
    }
    setResult({})
    setSentTo(address.trim())
  }

  if (sentTo)
    return (
      <div role="status" className="flex gap-3 text-sm">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
          <CheckIcon aria-hidden className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="text-base font-medium">One click left, in your inbox</p>
          <p className="mt-0.5 break-words text-muted-foreground">
            We sent a link to{" "}
            <span className="font-medium text-foreground">{sentTo}</span>.
            Press it to start.{" "}
            <button
              type="button"
              onClick={() => setSentTo("")}
              className={inlineButton}
            >
              Wrong address?
            </button>
          </p>
        </div>
      </div>
    )

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        send(email)
      }}
    >
      <Field data-invalid={result.error ? true : undefined}>
        <FieldLabel htmlFor="newsletter-email">Your email</FieldLabel>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            ref={input}
            id="newsletter-email"
            type="email"
            size="lg"
            autoComplete="email"
            placeholder="ana@example.org"
            value={email}
            aria-invalid={result.error ? true : undefined}
            aria-describedby="newsletter-note"
            onChange={(event) => {
              setEmail(event.target.value)
              setResult({})
            }}
          />
          <Button type="submit" size="lg" className="px-3.5">
            Send me Thursday&apos;s
          </Button>
        </div>
      </Field>
      <div id="newsletter-note" className="mt-2.5 min-h-5 text-sm">
        {result.error ? (
          <FieldError>{result.error}</FieldError>
        ) : result.suggestion ? (
          <p role="alert" className="break-words text-muted-foreground">
            Did you mean{" "}
            <button
              type="button"
              className={inlineButton}
              onClick={() => {
                setEmail(result.suggestion ?? "")
                send(result.suggestion ?? "", true)
              }}
            >
              {result.suggestion}
            </button>
            ? If not, press the button again.
          </p>
        ) : (
          <p className="text-muted-foreground">
            One email a week. Leave from the link at the bottom of any of them.
          </p>
        )}
      </div>
    </form>
  )
}
