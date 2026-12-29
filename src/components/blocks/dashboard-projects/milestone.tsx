"use client"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

import type { Milestone } from "./data"
import { dayLabel, daysFromToday, isLate } from "./time"

export function Diamond({ look }: { look: "done" | "next" | "late" }) {
  return (
    <svg aria-hidden viewBox="0 0 12 12" className="size-3 shrink-0">
      <path
        d="M6 1.2 10.8 6 6 10.8 1.2 6Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className={cn(
          look === "done" && "fill-foreground stroke-foreground",
          look === "next" && "fill-card stroke-foreground",
          look === "late" && "fill-destructive stroke-destructive"
        )}
      />
    </svg>
  )
}

function when(day: string) {
  const days = daysFromToday(day)
  const count = Math.abs(days)
  const unit = count === 1 ? "day" : "days"
  if (days === 0) return "today"
  return days < 0 ? `${count} ${unit} ago` : `in ${count} ${unit}`
}

export function MilestoneMark({
  milestone,
  at,
  onDone,
}: {
  milestone: Milestone
  at: number
  onDone: (done: boolean) => void
}) {
  if (at < 0 || at > 100) return null
  const late = isLate(milestone)
  const look = milestone.done ? "done" : late ? "late" : "next"
  // Near the right edge the name goes on the other side of the mark.
  const flip = at > 88

  return (
    <Popover>
      <PopoverTrigger
        style={flip ? { right: `calc(${100 - at}% - 10px)` } : { left: `calc(${at}% - 10px)` }}
        className={cn(
          "absolute bottom-1.5 z-[11] flex h-6 items-center gap-1.5 rounded-md bg-card px-1 text-xs whitespace-nowrap transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 aria-expanded:bg-muted",
          flip && "flex-row-reverse",
          milestone.done && "text-muted-foreground",
          late && "font-medium text-destructive"
        )}
      >
        <Diamond look={look} />
        {milestone.name}
        <span className="sr-only">
          , {dayLabel(milestone.day)}, {look === "next" ? "to come" : look}
        </span>
      </PopoverTrigger>
      <PopoverContent align={flip ? "end" : "start"} className="w-64">
        <PopoverHeader>
          <PopoverTitle>{milestone.name}</PopoverTitle>
          <p className={cn("text-xs", late ? "text-destructive" : "text-muted-foreground")}>
            {late ? "Late: " : ""}
            {dayLabel(milestone.day)}, {when(milestone.day)}
          </p>
          <PopoverDescription>{milestone.note}</PopoverDescription>
        </PopoverHeader>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onDone(!milestone.done)}
        >
          {milestone.done ? "Mark as not done" : "Mark as done"}
        </Button>
      </PopoverContent>
    </Popover>
  )
}
