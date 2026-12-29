"use client"

import { cn } from "@/lib/utils"

import { duration, type Job } from "./data"

export function WaitingList({
  jobs,
  picked,
  onPick,
}: {
  jobs: Job[]
  picked?: string
  onPick: (id: string | undefined) => void
}) {
  return (
    <div className="min-w-0 border-b lg:border-r lg:border-b-0">
      <h2 className="flex h-9 items-center border-b px-3 text-xs font-medium text-muted-foreground">
        Waiting for a time
      </h2>
      {jobs.length ? (
        <ul className="flex gap-1.5 overflow-x-auto p-2 lg:grid lg:overflow-visible">
          {jobs.map((job) => (
            <li key={job.id} className="w-52 shrink-0 lg:w-auto">
              <button
                type="button"
                aria-pressed={job.id === picked}
                onClick={() => onPick(job.id === picked ? undefined : job.id)}
                className={cn(
                  "grid w-full gap-0.5 rounded-md border px-2.5 py-2 text-left outline-none transition-colors hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50",
                  job.id === picked &&
                    "border-brand bg-brand/5 hover:bg-brand/5 dark:bg-brand/10"
                )}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate font-medium">{job.title}</span>
                  <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                    {duration(job.length)}
                  </span>
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  {job.customer}, {job.area}
                </span>
                <span className="text-xs text-muted-foreground">
                  Needs {job.trade.toLowerCase()}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="p-3 text-pretty text-muted-foreground">
          Every call has a time. New ones land here as they come in.
        </p>
      )}
    </div>
  )
}
