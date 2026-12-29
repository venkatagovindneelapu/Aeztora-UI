"use client"

import * as React from "react"
import { FileTextIcon, FileWarningIcon, SearchXIcon, SendHorizontalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { StreamText } from "@/components/ui/stream-text"
import { cn } from "@/lib/utils"

import { Asked, CaseFrame, Trouble } from "./case-frame"

const chapters = [
  { id: "ground", name: "Ground and water", pages: 96 },
  { id: "frame", name: "Frame and roof", pages: 148 },
  { id: "costs", name: "Costs", pages: 62 },
]
const room = 200

/** The file does not fit. The person chooses the chapters that do. */
export function TooLongCase() {
  const [taken, setTaken] = React.useState(["ground", "frame", "costs"])
  const [read, setRead] = React.useState(false)
  const pages = chapters.filter((item) => taken.includes(item.id)).reduce((sum, item) => sum + item.pages, 0)
  return (
    <CaseFrame code="413" title="The file is too long" solved={read} onReset={() => setRead(false)}>
      <p className="ml-auto flex w-fit items-center gap-2 bg-muted px-3 py-2 text-sm">
        <FileTextIcon className="size-4 text-muted-foreground" />
        barn-survey.pdf
      </p>
      {read ? (
        <StreamText fromStart text={`I have read ${pages} pages. Ask me anything about them. If you need the rest, start a second chat with it.`} />
      ) : (
        <Trouble
          icon={FileWarningIcon}
          actions={
            <Button size="sm" disabled={pages > room || pages === 0} onClick={() => setRead(true)}>
              {pages > room ? "Leave something out" : "Read these pages"}
            </Button>
          }
        >
          <p className="font-medium tabular-nums">
            {pages} pages, there is room for {room}
          </p>
          <div className="mt-2 space-y-0.5">
            {chapters.map((item) => (
              <label key={item.id} className="flex min-h-8 cursor-pointer items-center gap-2.5">
                <Checkbox checked={taken.includes(item.id)} onCheckedChange={(on) => setTaken(on ? [...taken, item.id] : taken.filter((id) => id !== item.id))} />
                <span className={cn("flex-1", !taken.includes(item.id) && "text-muted-foreground")}>{item.name}</span>
                <span className="text-muted-foreground tabular-nums">{item.pages}</span>
              </label>
            ))}
          </div>
        </Trouble>
      )}
    </CaseFrame>
  )
}

/** Nothing in the files fits the question. It says so and does not make something up. */
export function NothingFoundCase() {
  const [way, setWay] = React.useState<"web" | "own" | null>(null)
  return (
    <CaseFrame code="404" title="Nothing in your files" solved={way !== null} onReset={() => setWay(null)}>
      <Asked>May guests park on the grass?</Asked>
      {way ? (
        <>
          <StreamText
            fromStart
            text={
              way === "web"
                ? "The town page says cars may stand on grass for events of one day, if the ground is dry. Ring the parks office on the morning itself."
                : "Most campsites allow it for a night when the ground is dry. That is what is usual, not what your house rules say."
            }
          />
          <p className="mt-auto text-xs text-muted-foreground">{way === "web" ? "From the web, not from your files" : "From what it learned, without a source"}</p>
        </>
      ) : (
        <Trouble
          icon={SearchXIcon}
          actions={
            <>
              <Button size="sm" onClick={() => setWay("web")}>
                Look on the web
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setWay("own")}>
                Answer without a source
              </Button>
            </>
          }
        >
          <p className="font-medium">14 files read, no word about parking</p>
          <p className="text-muted-foreground">I would rather say so than guess.</p>
        </Trouble>
      )}
    </CaseFrame>
  )
}

const starters = ["Plan a week of dinners for four", "Explain my electricity bill", "Write a note for the new neighbours"]
const replies: Record<string, string> = {
  [starters[0]]: "Gladly. Two quick questions first: does anybody not eat fish, and which evening are you home late?",
  [starters[1]]: "Send me a photo of it. I need the page with the meter readings, usually the second one.",
  [starters[2]]: "Welcome to number 12! The bins go out on Tuesday, and the good bakery is behind the church.",
}

/** The very first visit. The empty chat offers three ways to begin. */
export function EmptyCase() {
  const [asked, setAsked] = React.useState("")
  const [draft, setDraft] = React.useState("")
  return (
    <CaseFrame code="0" title="Nothing here yet" solved={asked !== ""} onReset={() => setAsked("")}>
      {asked ? (
        <>
          <Asked>{asked}</Asked>
          <StreamText fromStart text={replies[asked] ?? "Good question to begin with. Tell me a little more: who is it for, and when do you need it?"} />
        </>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">Start with one of these, or with your own words.</p>
          <div className="divide-y border-y">
            {starters.map((text) => (
              <button
                key={text}
                type="button"
                onClick={() => setAsked(text)}
                className="block w-full py-2.5 text-left text-sm font-medium outline-none hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {text}
              </button>
            ))}
          </div>
          <form
            className="mt-auto flex gap-1.5"
            onSubmit={(event) => {
              event.preventDefault()
              if (draft.trim()) setAsked(draft.trim())
              setDraft("")
            }}
          >
            <Input aria-label="Your question" placeholder="Ask something" value={draft} onChange={(event) => setDraft(event.target.value)} />
            <Button type="submit" size="icon" aria-label="Send" disabled={!draft.trim()}>
              <SendHorizontalIcon />
            </Button>
          </form>
        </>
      )}
    </CaseFrame>
  )
}
