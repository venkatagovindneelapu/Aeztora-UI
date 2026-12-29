"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { count, mostRead } from "./data"

const label = "font-mono text-[0.6875rem] tracking-[0.1em] uppercase"

function Subscribe() {
  const [email, setEmail] = React.useState("")
  const [error, setError] = React.useState("")
  const [sent, setSent] = React.useState(false)

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        const good = /^\S+@\S+\.\S+$/.test(email)
        setError(good ? "" : "Enter an email address, like mara@harbour.net.")
        setSent(good)
      }}
      className="rounded-xl bg-muted p-1 ring-1 ring-foreground/5"
    >
      <div className="rounded-lg bg-card p-4 shadow-raised ring-1 ring-foreground/10">
        <p className="font-medium">One story, every Thursday</p>
        <p className="mt-1 text-sm text-pretty text-muted-foreground">
          Sent at low water. 12,600 people read it.
        </p>
        <div role="status" className={sent ? "mt-3" : "sr-only"}>
          {sent ? (
            <p className="flex items-start gap-2 rounded-lg bg-muted px-3 py-2 text-sm">
              <CheckIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />
              <span className="min-w-0 break-words">
                Done. The next one goes to {email}.
              </span>
            </p>
          ) : null}
        </div>
        {sent ? null : (
          <Field data-invalid={!!error} className="mt-3">
            <FieldLabel htmlFor="log-email" className="sr-only">
              Email
            </FieldLabel>
            <div className="flex gap-2">
              <Input
                id="log-email"
                type="email"
                autoComplete="email"
                placeholder="you@harbour.net"
                value={email}
                aria-invalid={!!error}
                aria-describedby={error ? "log-email-error" : undefined}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setError("")
                }}
              />
              <Button type="submit">Sign up</Button>
            </div>
            <FieldError id="log-email-error">{error}</FieldError>
          </Field>
        )}
      </div>
    </form>
  )
}

/** Next to the lead: what other people read, and a way to get the next one. */
export function Rail() {
  return (
    <aside className="flex flex-col gap-8">
      <section aria-labelledby="most-read">
        <h2 id="most-read" className={`${label} border-b border-foreground pb-3`}>
          Most read this year
        </h2>
        <ol className="divide-y">
          {mostRead.map(({ post, reads }, i) => (
            <li key={post.slug} className="group relative flex gap-4 py-4">
              <span
                aria-hidden
                className="w-7 text-3xl leading-none font-semibold tracking-tight text-muted-foreground tabular-nums transition-colors duration-150 group-hover:text-foreground motion-reduce:transition-none"
              >
                {i + 1}
              </span>
              <p className="min-w-0 flex-1 leading-snug">
                <a
                  href="#"
                  className="font-medium text-pretty underline-offset-4 outline-none group-hover:underline after:absolute after:inset-0 after:rounded-md focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                >
                  {post.title}
                </a>
                <span className="mt-1 block text-sm text-muted-foreground tabular-nums">
                  {count.format(reads)} readers
                </span>
              </p>
            </li>
          ))}
        </ol>
      </section>
      <div className="lg:mt-auto">
        <Subscribe />
      </div>
    </aside>
  )
}
