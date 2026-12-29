"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { mark, type Sentence } from "./measure"

const type = "col-start-1 row-start-1 min-h-96 w-full resize-none p-0 font-serif text-lg leading-[1.75] break-words whitespace-pre-wrap sm:text-xl sm:leading-[1.75]"

/** The page itself. A second copy of the text stands behind it and carries the marks. */
export function Page({ text, onText, caret, onCaret, echo, sentence, field, className }: {
  text: string
  onText: (text: string) => void
  caret: boolean
  onCaret: (at: number | null) => void
  echo: string | null
  sentence: Sentence | undefined
  field: React.RefObject<HTMLTextAreaElement | null>
  className?: string
}) {
  const id = React.useId()
  return (
    <div className={cn("bg-card px-5 py-10 shadow-floating ring-1 ring-foreground/10 sm:px-14 sm:py-16", className)}>
      <label htmlFor={id} className="mb-8 block font-serif text-2xl italic sm:mb-10 sm:text-3xl">Chapter nine</label>
      <div className="grid">
        <div aria-hidden className={cn(type, "text-transparent")}>
          {mark(text, echo, caret ? sentence : undefined).map((part) => (
            <span key={part.from} className={cn("rounded-xs transition-colors duration-200", part.echo ? "bg-warning/35 box-decoration-clone py-1" : part.live && "bg-foreground/6 box-decoration-clone py-1")}>{part.text}</span>
          ))}
          {" "}
        </div>
        <textarea
          id={id}
          ref={field}
          value={text}
          onChange={(event) => {
            onText(event.target.value)
            onCaret(event.target.selectionStart)
          }}
          onSelect={(event) => onCaret(event.currentTarget.selectionStart)}
          onBlur={() => onCaret(null)}
          spellCheck={false}
          className={cn(type, "relative overflow-hidden bg-transparent caret-brand outline-none")}
        />
      </div>
    </div>
  )
}
