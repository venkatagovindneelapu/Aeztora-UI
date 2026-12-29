"use client"

import * as React from "react"

import { AsyncButton } from "@/components/ui/async-button"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { emailProblem, sendLink, suggestEmail } from "./email"
import { Row } from "./row"

const facts = [
  { title: "One email", text: "The link in it signs you in." },
  { title: "15 minutes", text: "Then the link stops working." },
  { title: "No password", text: "So there is none to lose." },
]

export function EmailStep({
  startWith,
  onSent,
}: {
  startWith: string
  onSent: (email: string) => void
}) {
  const id = React.useId()
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [email, setEmail] = React.useState(startWith)
  const [tried, setTried] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const error = tried ? emailProblem(email) : undefined
  const suggestion = suggestEmail(email)

  // Coming back to change the address, so it is ready to edit.
  React.useEffect(() => {
    if (startWith) inputRef.current?.select()
  }, [startWith])

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (busy) return
    setTried(true)
    if (emailProblem(email)) return inputRef.current?.focus()
    setBusy(true)
    const sent = await sendLink(email)
    onSent(sent.email)
  }

  return (
    <>
      <Row grow className="flex flex-col justify-center py-16">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          Sign in with your email
        </h1>
        <p className="mt-2 text-pretty text-muted-foreground">
          We send you a link. Open it and you are back at your desk.
        </p>
        <form noValidate onSubmit={submit} className="mt-8">
          <Field data-invalid={Boolean(error)}>
            <FieldLabel htmlFor={id}>Email</FieldLabel>
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                id={id}
                name="email"
                type="email"
                size="lg"
                autoComplete="email"
                placeholder="name@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(error)}
                aria-describedby={`${id}-note`}
              />
              <AsyncButton
                type="submit"
                size="lg"
                className="px-3"
                status={busy ? "pending" : "idle"}
                pendingText="Sending"
              >
                Send link
              </AsyncButton>
            </div>
            <div id={`${id}-note`} className="min-h-5">
              {error ? (
                <FieldError>{error}</FieldError>
              ) : suggestion ? (
                <FieldDescription>
                  Did you mean{" "}
                  <Button
                    variant="link"
                    className="h-auto rounded-sm border-0 p-0 underline"
                    onClick={() => {
                      setEmail(suggestion)
                      inputRef.current?.focus()
                    }}
                  >
                    {suggestion}
                  </Button>
                  ?
                </FieldDescription>
              ) : null}
            </div>
          </Field>
        </form>
      </Row>
      <Row className="px-0 sm:px-0">
        <dl className="grid divide-y text-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {facts.map((fact) => (
            <div
              key={fact.title}
              className="flex justify-between gap-4 px-5 py-3 sm:block sm:py-5 sm:first:pl-10"
            >
              <dt className="font-medium">{fact.title}</dt>
              <dd className="text-pretty text-muted-foreground sm:mt-0.5">
                {fact.text}
              </dd>
            </div>
          ))}
        </dl>
      </Row>
    </>
  )
}
