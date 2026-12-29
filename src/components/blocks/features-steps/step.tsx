import { Pattern } from "@/components/ui/pattern"
import { cn } from "@/lib/utils"

import { dayName, isClosed } from "./schedule"

type Kind = "post" | "workshop" | "closed"

export function DayMark({
  kind,
  className,
}: {
  kind: Kind
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative block border-foreground/30",
        kind === "workshop" ? "bg-foreground" : "bg-card",
        className
      )}
    >
      {kind === "closed" ? (
        <Pattern
          variant="diagonal"
          size={4}
          className="text-foreground/40 dark:text-foreground/45"
        />
      ) : null}
    </span>
  )
}

/** One step, and a stretch of the ruler with every day it takes. */
export function Step({
  title,
  text,
  start,
  end,
  atWorkshop = false,
  last = false,
  action,
  children,
}: {
  title: string
  text: string
  start: number
  /** The day the next step starts. */
  end: number
  atWorkshop?: boolean
  last?: boolean
  action?: React.ReactNode
  children: React.ReactNode
}) {
  const days = Array.from({ length: end - start }, (_, i) => start + i)

  return (
    <li className="grid grid-cols-[4.25rem_minmax(0,1fr)] gap-x-4 lg:grid-cols-[11.5rem_minmax(0,1fr)] lg:gap-x-10">
      <ol className="flex flex-col">
        {days.map((day, i) => (
          <li
            key={day}
            className={cn(
              "flex justify-between gap-2",
              last ? "h-12" : "min-h-11 flex-1"
            )}
          >
            <span
              className={cn(
                "-mt-1",
                i
                  ? "text-xs text-muted-foreground lg:text-sm"
                  : "text-base font-semibold lg:-mt-1.5 lg:text-2xl lg:tracking-[-0.02em]"
              )}
            >
              <span aria-hidden className="lg:hidden">
                {dayName(day).slice(0, 3)}
              </span>
              <span className="max-lg:sr-only">{dayName(day)}</span>
              {isClosed(day) ? <span className="sr-only">, closed</span> : null}
            </span>
            <DayMark
              kind={isClosed(day) ? "closed" : atWorkshop ? "workshop" : "post"}
              className={cn(
                "w-3 border-x border-t",
                atWorkshop && !isClosed(day) && "border-t-background",
                last && "border-b"
              )}
            />
          </li>
        ))}
      </ol>
      <div
        className={cn(
          "-mt-1 grid content-start gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1fr)_25rem]",
          last ? "pb-1" : "pb-12 lg:pb-14"
        )}
      >
        <div>
          <h3 className="text-base font-semibold lg:-mt-0.5 lg:text-2xl lg:tracking-[-0.02em]">
            {title}
          </h3>
          <p className="mt-1.5 max-w-[42ch] text-pretty text-muted-foreground lg:mt-2.5">
            {text}
          </p>
          {action ? <div className="mt-5">{action}</div> : null}
        </div>
        <div className="overflow-hidden rounded-lg bg-card text-sm shadow-raised ring-1 ring-foreground/10 lg:mt-1">
          {children}
        </div>
      </div>
    </li>
  )
}
