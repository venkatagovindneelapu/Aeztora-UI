"use client"

import { MinusIcon, PlusIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { clock, jobs, long, type Stretch } from "./data"

/** What the chosen piece was. For a hole it asks, for a piece it can be changed. */
export function PiecePanel({
  item,
  onJob,
  onEdge,
  onRemove,
}: {
  item: Stretch
  onJob: (job: string) => void
  onEdge: (edge: "from" | "to", by: number) => void
  onRemove: () => void
}) {
  return (
    <div>
      <h3 className="font-heading text-2xl font-semibold tracking-tight" aria-live="polite">
        {item.job ? (item.running ? "This is running" : "This was") : "What was this?"}
      </h3>
      <p className="mt-1 text-muted-foreground tabular-nums">
        {clock(item.from)} to {item.running ? "now" : clock(item.to)}, {long(item.to - item.from)}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {jobs.map((job) => (
          <Button key={job.id} variant="outline" size="lg" aria-pressed={item.job === job.id} onClick={() => onJob(job.id)} className={cn(item.job === job.id && "border-foreground dark:border-foreground")}>
            <span aria-hidden className={cn("size-2.5", job.fill)} />
            {job.name}
          </Button>
        ))}
      </div>
      {item.job ? (
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
          <Edge name="Start" value={clock(item.from)} onChange={(by) => onEdge("from", by)} />
          {item.running ? null : <Edge name="End" value={clock(item.to)} onChange={(by) => onEdge("to", by)} />}
          <Button variant="ghost" onClick={onRemove}>
            <Trash2Icon data-icon="inline-start" />
            Take it off the tape
          </Button>
        </div>
      ) : null}
    </div>
  )
}

function Edge({ name, value, onChange }: { name: string; value: string; onChange: (by: number) => void }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-muted-foreground">{name}</span>
      <Button variant="outline" size="icon" aria-label={`${name} five minutes earlier`} onClick={() => onChange(-5)}>
        <MinusIcon />
      </Button>
      <span className="w-12 text-center font-medium tabular-nums">{value}</span>
      <Button variant="outline" size="icon" aria-label={`${name} five minutes later`} onClick={() => onChange(5)}>
        <PlusIcon />
      </Button>
    </div>
  )
}
