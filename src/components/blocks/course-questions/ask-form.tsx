"use client"

import * as React from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { facePhoto } from "@/lib/sample-photos"

/** Sends nothing by itself: `onAsk` gets the text. */
export function AskForm({ onAsk }: { onAsk: (text: string) => void }) {
  const [text, setText] = React.useState("")
  const [error, setError] = React.useState("")

  const send = (event: React.FormEvent) => {
    event.preventDefault()
    if (text.trim().length < 8) {
      setError("Write your question first, a few words are enough.")
      return
    }
    onAsk(text.trim())
    setText("")
    setError("")
  }

  return (
    <form onSubmit={send} noValidate className="rounded-xl bg-muted p-1 ring-1 ring-foreground/5">
      <div className="flex items-center gap-3 px-3 py-3">
        <Avatar size="lg">
          <AvatarImage src={facePhoto("Eamon")} alt="" />
          <AvatarFallback>ET</AvatarFallback>
        </Avatar>
        <p className="leading-tight">
          <label htmlFor="course-questions-text" className="block font-medium">
            Ask Eamon yourself
          </label>
          <span className="block text-sm text-muted-foreground">He answers within two days</span>
        </p>
      </div>
      <div className="rounded-lg bg-card p-3 shadow-raised ring-1 ring-foreground/10">
        <Textarea
          id="course-questions-text"
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            setError("")
          }}
          rows={3}
          placeholder="Can I do this with one eye?"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "course-questions-error" : undefined}
        />
        <div className="mt-3 flex items-center justify-between gap-3">
          <p id="course-questions-error" role="alert" className="text-sm text-destructive">
            {error}
          </p>
          <Button type="submit" size="lg">
            Send question
          </Button>
        </div>
      </div>
    </form>
  )
}
