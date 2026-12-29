"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

/** A sample form. It keeps the words on the page. Send them to your own server in `submit`. */
export function BarrierForm({ way }: { way: string }) {
  const [text, setText] = React.useState("")
  const [mail, setMail] = React.useState("")
  const [state, setState] = React.useState<"open" | "empty" | "done">("open")
  const field = React.useRef<HTMLTextAreaElement>(null)
  const done = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (state === "done") done.current?.focus()
  }, [state])

  if (state === "done")
    return (
      <div ref={done} tabIndex={-1} className="border-l-2 border-foreground pl-5 outline-none">
        <p className="font-medium">Thank you. This is what Moira will read:</p>
        <p className="mt-2 text-pretty wrap-anywhere text-muted-foreground">{`"${text.trim()}"`}</p>
        <p className="mt-2 text-sm text-muted-foreground">{mail.trim() ? `She answers to ${mail.trim()} within five working days.` : "You left no address, so she cannot answer. She will still look at it."}</p>
        <Button variant="outline" className="mt-4" onClick={() => setState("open")}>
          Change it
        </Button>
      </div>
    )

  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault()
        if (text.trim()) return setState("done")
        setState("empty")
        field.current?.focus()
      }}
    >
      <Field data-invalid={state === "empty"}>
        <FieldLabel htmlFor="accessibility-barrier">What stopped you?</FieldLabel>
        <Textarea ref={field} id="accessibility-barrier" value={text} onChange={(event) => { setText(event.target.value); setState("open") }} rows={4} aria-invalid={state === "empty"} aria-describedby="accessibility-barrier-help" />
        <FieldDescription id="accessibility-barrier-help">{`We add "${way}" for you.`}</FieldDescription>
        {state === "empty" ? <FieldError>Write a few words, then we know where to look.</FieldError> : null}
      </Field>
      <Field>
        <FieldLabel htmlFor="accessibility-mail">Email, if you want an answer</FieldLabel>
        <Input id="accessibility-mail" type="email" autoComplete="email" value={mail} onChange={(event) => setMail(event.target.value)} />
      </Field>
      <Button type="submit" size="lg" className="self-start">
        Tell us
      </Button>
    </form>
  )
}
