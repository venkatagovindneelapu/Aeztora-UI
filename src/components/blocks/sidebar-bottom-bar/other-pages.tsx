"use client"

import * as React from "react"
import { facePhoto } from "@/lib/sample-photos"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { people, type Bed, type Job } from "./data"

const title = "font-heading text-3xl font-semibold tracking-tight text-balance sm:text-5xl"

type JobsPageProps = { jobs: Job[]; typing: number; onToggle: (id: number) => void; onAdd: (what: string) => void }

/** `typing` goes up each time someone presses the plus, and puts the cursor in the field. */
export function JobsPage({ jobs, typing, onToggle, onAdd }: JobsPageProps) {
  const [what, setWhat] = React.useState("")
  const field = React.useRef<HTMLInputElement>(null)
  React.useEffect(() => {
    if (typing) field.current?.focus()
  }, [typing])
  return (
    <>
      <h1 className={title}>{jobs.filter((job) => !job.done).length} jobs to share</h1>
      <form
        className="mt-6 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          if (!what.trim()) return
          onAdd(what.trim())
          setWhat("")
        }}
      >
        <Input ref={field} size="lg" aria-label="New job" placeholder="What needs doing?" value={what} onChange={(event) => setWhat(event.target.value)} />
        <Button type="submit" size="lg" disabled={!what.trim()}>Add</Button>
      </form>
      <ul className="mt-4 divide-y border-y text-sm">
        {jobs.map((job) => (
          <li key={job.id}>
            <label className="flex min-h-14 cursor-pointer items-center gap-4 has-data-checked:text-muted-foreground has-data-checked:line-through">
              <Checkbox checked={Boolean(job.done)} onCheckedChange={() => onToggle(job.id)} />
              <span className="flex-1 font-medium text-pretty">{job.what}</span>
              <span className="text-muted-foreground">{job.who}</span>
            </label>
          </li>
        ))}
      </ul>
    </>
  )
}

export function BasketPage({ beds, onPick }: { beds: Bed[]; onPick: (id: string) => void }) {
  const ripe = beds.filter((bed) => bed.ripe)
  return (
    <>
      <h1 className={title}>{ripe.length ? "Ripe today" : "All picked"}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{ripe.length ? "Take what you eat tonight, and leave the rest for the others." : "Come back in two days."}</p>
      <ul className="mt-6 divide-y border-y text-sm">
        {ripe.map((bed) => (
          <li key={bed.id} className="flex min-h-16 items-center gap-4">
            <span className="flex-1 leading-tight">
              <span className="block font-medium">{bed.grows}</span>
              <span className="text-muted-foreground">{bed.name}</span>
            </span>
            <span className="tabular-nums">{bed.ripe}</span>
            <Button variant="outline" onClick={() => onPick(bed.id)}>Picked</Button>
          </li>
        ))}
      </ul>
    </>
  )
}

export function PeoplePage() {
  return (
    <>
      <h1 className={title}>Four neighbours, one hose</h1>
      <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
        {people.map((person) => (
          <li key={person.name} className="flex items-center gap-4 rounded-xl bg-card p-4 shadow-raised ring-1 ring-foreground/10">
            <Avatar size="xl">
              <AvatarImage src={facePhoto(person.name)} alt="" />
              <AvatarFallback>{person.name[0]}</AvatarFallback>
            </Avatar>
            <span className="leading-tight">
              <span className="block text-base font-semibold tracking-tight">{person.name}</span>
              <span className="block">{person.says}</span>
              <span className="text-muted-foreground">{person.since}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}
