"use client"

import { ChevronDownIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { cn } from "@/lib/utils"
import { sourcesOf, type Answer } from "./answers"
import { quoteOf } from "./lease"

function SourceNumber({ number, active }: { number: number; active: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-xs px-1 text-[0.6875rem] leading-none font-medium tabular-nums transition-colors",
        active ? "bg-brand text-brand-foreground" : "bg-muted text-foreground group-hover/source:bg-foreground/15"
      )}
    >
      {number}
    </span>
  )
}

/** The answer as text without marks, with its sources below. */
const asText = ({ question, text }: Answer) => {
  const sources = sourcesOf(text)
  return [
    question,
    text.replace(/ ?\[(\d\.\d)\]/g, (_, id) => ` (${id})`),
    sources.map((id) => `${id} “${quoteOf(id)}”`).join("\n"),
  ].join("\n\n")
}

/** One question. Open, it is a sheet with the answer. Closed, it is a single line. */
export function AnswerCard({
  answer,
  open,
  words,
  source,
  onOpen,
  onSource,
  onRemove,
}: {
  answer: Answer
  open: boolean
  /** How many words are on screen while the answer is being written. */
  words?: number
  /** The source that is selected in the document. */
  source: string | null
  onOpen: () => void
  onSource: (id: string) => void
  onRemove: () => void
}) {
  const writing = words !== undefined
  const text = writing ? (answer.text.match(/\S+\s*/g) ?? []).slice(0, words).join("") : answer.text
  const sources = sourcesOf(answer.text)

  return (
    <li
      className={cn(
        "rounded-lg transition-[background-color,box-shadow] duration-150 motion-reduce:transition-none",
        open ? "bg-card shadow-raised ring-1 ring-foreground/10" : "hover:bg-foreground/5"
      )}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          onClick={onOpen}
          className={cn(
            "flex w-full items-start gap-3 rounded-lg px-3.5 text-left text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
            open ? "pt-3 pb-1.5" : "py-2.5"
          )}
        >
          <span className="min-w-0 flex-1 text-pretty">{answer.question}</span>
          <ChevronDownIcon
            aria-hidden="true"
            className={cn("mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none", open && "rotate-180")}
          />
        </button>
      </h3>
      {open && (
        <div aria-busy={writing || undefined}>
          {writing && !words ? (
            <p role="status" className="shimmer w-fit px-3.5 pb-3.5 text-sm text-muted-foreground">
              Reading the lease
            </p>
          ) : (
            <div className="flex flex-col gap-3 px-3.5 pb-3.5 text-sm leading-6">
              {text.split("\n\n").map((part, index) => (
                <p key={index} className="text-pretty">
                  {part.split(/(\S+ ?\[\d\.\d\])/).map((piece, at) => {
                    const [, word, id] = /^(\S+) ?\[(\d\.\d)\]$/.exec(piece) ?? []
                    if (!id) return piece
                    const number = sources.indexOf(id) + 1
                    return (
                      // The number stays on the same line as the word before it.
                      <span key={at} className="whitespace-nowrap">
                        {word}
                        <button
                          type="button"
                          aria-label={`Source ${number}, point ${id}`}
                          onClick={() => onSource(id)}
                          className="group/source ml-1 inline-flex rounded-xs align-[0.05em] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                        >
                          <SourceNumber number={number} active={source === id} />
                        </button>
                      </span>
                    )
                  })}
                </p>
              ))}
            </div>
          )}
          {!writing && (
            <>
              {sources.length > 0 && (
                <ol aria-label="Sources" className="flex flex-col border-t p-1">
                  {sources.map((id, index) => (
                    <li key={id}>
                      <button
                        type="button"
                        aria-current={source === id || undefined}
                        onClick={() => onSource(id)}
                        className="group/source flex h-8 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-sm outline-none hover:bg-muted/70 focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=true]:bg-muted/70"
                      >
                        <SourceNumber number={index + 1} active={source === id} />
                        <span className="min-w-0 flex-1 truncate text-muted-foreground group-aria-[current=true]/source:text-foreground">
                          {quoteOf(id)}
                        </span>
                        <span className="text-xs text-muted-foreground tabular-nums">{id}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              )}
              <div className="flex items-center gap-0.5 border-t px-1.5 py-1">
                <CopyButton value={asText(answer)} size="sm">
                  Copy{sources.length > 0 && " with sources"}
                </CopyButton>
                <Button variant="ghost" size="icon-sm" className="ml-auto text-muted-foreground" aria-label="Remove question" onClick={onRemove}>
                  <Trash2Icon />
                </Button>
              </div>
            </>
          )}
        </div>
      )}
    </li>
  )
}
