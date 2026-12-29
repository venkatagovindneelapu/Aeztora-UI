"use client"

import { CheckIcon, LockIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { steps, type StepId } from "./data"

type StepNavProps = { open: StepId; done: Record<StepId, number>; reach: number; onOpen: (id: StepId) => void }

/** The menu is the to-do list. The line between two steps fills while you work on the upper one. */
export function StepNav({ open, done, reach, onOpen }: StepNavProps) {
  const left = steps.filter((step) => done[step.id] < 1).reduce((sum, step) => sum + step.minutes, 0)
  return (
    <nav aria-label="Steps" className="flex shrink-0 flex-col border-b bg-sidebar text-sm md:w-76 md:border-r md:border-b-0">
      <div className="hidden px-6 pt-6 pb-8 md:block">
        <p className="flex items-center gap-2.5 font-semibold tracking-tight">
          <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" className="size-5">
            <path d="M5 3h11l3 3v15H5zM8 8h8M8 12h8M8 16h4" />
          </svg>
          Tenon and Son
        </p>
        <p className="mt-6 font-heading text-3xl leading-8 font-semibold tracking-tight">Close 2026</p>
        <p aria-live="polite" className="mt-1.5 text-muted-foreground">{left ? `About ${left} minutes left` : "All done"}</p>
      </div>
      <ol className="flex md:min-h-0 md:flex-1 md:flex-col md:overflow-y-auto md:px-4 md:pb-4">
        {steps.map((step, index) => {
          const locked = index > reach
          const ready = done[step.id] >= 1
          return (
            <li key={step.id} className="relative flex-1 md:max-h-24 md:flex-none md:pb-6">
              {index < steps.length - 1 ? (
                <span aria-hidden className="absolute top-8 bottom-0 left-[1.4375rem] hidden w-0.5 bg-foreground/12 md:block">
                  <span className="absolute inset-0 origin-top bg-success transition-transform duration-250 ease-out motion-reduce:transition-none" style={{ transform: `scaleY(${done[step.id]})` }} />
                </span>
              ) : null}
              <button
                type="button"
                disabled={locked}
                aria-current={open === step.id ? "step" : undefined}
                aria-label={`Step ${index + 1}, ${step.name}, ${ready ? "done" : locked ? "locked" : "open"}`}
                onClick={() => onOpen(step.id)}
                className="group/step relative flex h-14 w-full items-center justify-center gap-3 rounded-lg px-2 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset enabled:hover:bg-foreground/5 aria-[current]:bg-foreground/8 max-md:rounded-none md:h-12 md:justify-start"
              >
                <span
                  className={cn(
                    "relative flex size-8 shrink-0 items-center justify-center rounded-full border bg-sidebar font-medium tabular-nums transition-colors duration-250",
                    open === step.id && "border-foreground",
                    locked && "text-muted-foreground",
                    ready && "border-success bg-success text-background"
                  )}
                >
                  {ready ? <CheckIcon aria-hidden className="size-4 stroke-3" /> : locked ? <LockIcon aria-hidden className="size-3.5" /> : index + 1}
                </span>
                <span className="min-w-0 leading-tight max-md:hidden">
                  <span className={cn("block truncate font-medium", locked && "text-muted-foreground")}>{step.name}</span>
                  <span className="text-muted-foreground">{ready ? "Done" : `${step.minutes} min`}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
