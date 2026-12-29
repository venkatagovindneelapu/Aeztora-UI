"use client"

import * as React from "react"
import { ArrowUpIcon, CheckIcon, RotateCcwIcon } from "lucide-react"

import { AnimatedList, AnimatedListItem } from "@/components/ui/animated-list"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { cn } from "@/lib/utils"

import { people, threads, you, type Message } from "./data"
import { Person } from "./person"
import type { Notify } from "./use-notes"

export function Comments({ notify }: { notify: Notify }) {
  const [openId, setOpenId] = React.useState(threads[0].id)
  const [added, setAdded] = React.useState<Record<string, Message[]>>({})
  const [resolved, setResolved] = React.useState<string[]>([])
  const [typing, setTyping] = React.useState<string | null>(null)
  const [draft, setDraft] = React.useState("")
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)

  React.useEffect(() => () => clearTimeout(timer.current), [])

  const thread = threads.find((item) => item.id === openId) ?? threads[0]
  const messages = [...thread.messages, ...(added[thread.id] ?? [])]
  const done = resolved.includes(thread.id)

  const add = (id: string, message: Omit<Message, "id">) =>
    setAdded((now) => {
      const before = now[id] ?? []
      return { ...now, [id]: [...before, { ...message, id: `${id}-${before.length}` }] }
    })

  function reply(event: React.FormEvent) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setDraft("")
    add(thread.id, { who: you, time: "now", text })
    if (added[thread.id]?.length || typing) return
    setTyping(thread.id)
    timer.current = setTimeout(() => {
      setTyping(null)
      add(thread.id, thread.answer)
      notify({ who: thread.answer.who, kind: "comment", text: "answered you on", target: thread.words })
    }, 2200)
  }

  const phrase = (index: number) => {
    const { id, words } = threads[index]
    return (
      <button
        type="button"
        aria-pressed={id === thread.id}
        onClick={() => setOpenId(id)}
        className={cn(
          "rounded-xs px-0.5 underline decoration-2 underline-offset-4 outline-none transition-colors duration-150 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
          resolved.includes(id)
            ? "text-muted-foreground decoration-foreground/15"
            : id === thread.id
              ? "bg-brand/10 decoration-brand"
              : "decoration-foreground/25 hover:bg-muted"
        )}
      >
        {words}
      </button>
    )
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="border-b px-5 pt-5 pb-6">
        <p className="flex justify-between font-mono text-[0.6875rem] tracking-[0.1em] text-muted-foreground uppercase">
          <span>Page 22</span>
          <span>Draft 4</span>
        </p>
        <p className="mt-4 font-serif text-2xl leading-tight tracking-tight">The harbour that moved</p>
        <p className="mt-3 font-serif text-[0.9375rem]/7">
          When the channel silted up, the town did not dredge it. It took the quay apart,{" "}
          {phrase(0)}, and built it again {phrase(1)} to the east. The work took two winters. Every
          house on Quay Street still faces the old water.
        </p>
      </div>

      <div className="flex min-h-66 flex-1 flex-col bg-muted/40 p-4">
        <AnimatedList key={thread.id} enterFrom="bottom" max={5} className="[--list-gap:--spacing(3.5)]">
          {messages.map((message) => (
            <AnimatedListItem key={message.id} className="flex gap-2.5">
              <Person id={message.who} />
              <div className="min-w-0">
                <p className="flex items-baseline gap-2">
                  <span className="font-medium">
                    {message.who === you ? "You" : people[message.who].name}
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums">{message.time}</span>
                </p>
                <p className={cn("text-pretty", done && "text-muted-foreground")}>{message.text}</p>
              </div>
            </AnimatedListItem>
          ))}
        </AnimatedList>
        <p role="status" className="mt-3 h-5 pl-8.5 text-xs text-muted-foreground">
          {typing === thread.id ? `${people[thread.answer.who].name.split(" ")[0]} is typing` : null}
        </p>

        <div className="mt-auto flex items-center gap-2">
          {done ? (
            <>
              <p className="flex flex-1 items-center gap-1.5 text-muted-foreground">
                <CheckIcon aria-hidden className="size-4 text-success" />
                Settled by you
              </p>
              <Button
                variant="outline"
                onClick={() => setResolved(resolved.filter((id) => id !== thread.id))}
              >
                <RotateCcwIcon data-icon="inline-start" />
                Open again
              </Button>
            </>
          ) : (
            <>
              <form onSubmit={reply} className="min-w-0 flex-1">
                <InputGroup className="bg-card">
                  <InputGroupInput
                    aria-label="Reply"
                    placeholder={`Reply to ${people[messages[messages.length - 1].who].name.split(" ")[0]}`}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                  />
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton type="submit" size="icon-xs" variant="default" aria-label="Send reply" disabled={!draft.trim()}>
                      <ArrowUpIcon />
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
              </form>
              <Button
                variant="outline"
                size="icon"
                aria-label="Settle this thread"
                onClick={() => setResolved([...resolved, thread.id])}
              >
                <CheckIcon />
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
