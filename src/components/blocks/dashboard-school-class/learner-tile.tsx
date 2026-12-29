"use client"

import * as React from "react"
import { CheckIcon, XIcon } from "lucide-react"
import { motion } from "motion/react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { gained, last, PASS, skills, tests, type Learner, type SkillId } from "./data"

/** From the top of the drawing, in percent. The scale starts at 25 points. */
const drop = (score: number) => ((100 - Math.max(25, score)) / 75) * 100
const point = (values: number[]) => values.map((value, i) => `${((i / (values.length - 1)) * 100).toFixed(1)},${drop(value).toFixed(1)}`).join("L")

/** The way of one learner through eight tests, with the class in grey behind it. All tiles share one scale. */
function Way({ values, all, weak }: { values: number[]; all: number[]; weak: boolean }) {
  return (
    <span aria-hidden className="relative block h-full">
      <span className="absolute inset-x-0 h-px bg-border" style={{ top: `${drop(PASS)}%` }} />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <path d={`M${point(all)}`} fill="none" strokeWidth={1.5} vectorEffect="non-scaling-stroke" className="stroke-foreground/25" />
        <path d={`M${point(values)}`} fill="none" strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" className={weak ? "stroke-warning" : "stroke-chart-1"} />
      </svg>
      <span className={cn("absolute right-0 size-2.5 translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-background", weak ? "bg-warning" : "bg-chart-1")} style={{ top: `${drop(last(values))}%` }} />
    </span>
  )
}

export function LearnerTile({ learner, skill, all, open, lit, note, onOpen, onPoint, onNote }: {
  learner: Learner
  skill: SkillId
  all: number[]
  open: boolean
  lit: boolean
  note: string
  onOpen: (open: boolean) => void
  onPoint: (on: boolean) => void
  onNote: (note: string) => void
}) {
  const still = useReducedMotion()
  const [draft, setDraft] = React.useState(note)
  const values = learner.scores[skill]
  const now = last(values)
  const weak = now < PASS
  const up = gained(values)

  const face = (
    <Avatar size={open ? "lg" : "sm"}>
      {/* Sample photo. Put your own in its place. */}
      <AvatarImage src={facePhoto(learner.name)} alt="" />
      <AvatarFallback>{learner.name[0]}</AvatarFallback>
    </Avatar>
  )

  return (
    <motion.li
      layout={still ? false : "position"}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onPointerEnter={() => onPoint(true)}
      onPointerLeave={() => onPoint(false)}
      className={cn("relative border-r border-b bg-background transition-colors", open ? "z-1 col-span-2 row-span-2 bg-card shadow-floating outline outline-foreground/40" : "hover:bg-muted/50", lit && !open && "bg-muted")}
    >
      {open ? (
        <div className="flex h-full flex-col p-4 text-sm">
          <div className="flex items-start gap-3">
            {face}
            <div className="min-w-0 flex-1">
              <h2 className="truncate font-heading text-lg leading-tight font-semibold tracking-tight">{learner.name}</h2>
              <p className="truncate text-muted-foreground">From {learner.from}, came {learner.came} of 28 evenings</p>
            </div>
            <Button variant="ghost" size="icon" aria-label="Close" className="-mt-1 -mr-1" onClick={() => onOpen(false)}><XIcon /></Button>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
            {skills.map((item) => {
              const own = learner.scores[item.id]
              return (
                <div key={item.id}>
                  <dt className={cn("flex justify-between text-xs", item.id === skill ? "font-medium" : "text-muted-foreground")}>{item.name}<span className="text-foreground tabular-nums">{last(own)}</span></dt>
                  <dd className="mt-1 h-12 pr-1.5"><Way values={own} all={own} weak={last(own) < PASS} /></dd>
                </div>
              )
            })}
          </dl>
          <form
            className="mt-auto flex items-end gap-2 pt-4"
            onSubmit={(event) => {
              event.preventDefault()
              onNote(draft.trim())
            }}
          >
            <Textarea aria-label={`Note about ${learner.name}`} rows={2} className="min-h-14 flex-1 resize-none" placeholder="What should we practise?" value={draft} onChange={(event) => setDraft(event.target.value)} />
            <Button type="submit" size="lg" variant="outline" disabled={draft.trim() === note}>{note && draft.trim() === note ? <><CheckIcon data-icon="inline-start" />Saved</> : "Save"}</Button>
          </form>
        </div>
      ) : (
        <button type="button" onClick={() => onOpen(true)} aria-label={`${learner.name}, ${now} points, ${up >= 0 ? "up" : "down"} ${Math.abs(up)} since ${tests[0]}`} className="flex size-full flex-col p-3 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <span className="flex items-center gap-2 text-sm">
            {face}
            <span className="min-w-0 flex-1 truncate font-medium">{learner.name.split(" ")[0]}</span>
            <span className="font-heading text-lg leading-none font-semibold tracking-tight tabular-nums">{now}</span>
          </span>
          <span className="mt-3 block h-20 w-full pr-1.5"><Way values={values} all={all} weak={weak} /></span>
          <span className="mt-2 flex w-full justify-between gap-2 text-xs text-muted-foreground tabular-nums">
            <span className={cn("truncate", weak && "text-warning")}>{weak ? "Below the pass mark" : up === 0 ? "No change" : up > 0 ? `Up ${up}` : `Down ${-up}`}</span>
            {note ? <span className="text-foreground">Note</span> : null}
          </span>
        </button>
      )}
    </motion.li>
  )
}
