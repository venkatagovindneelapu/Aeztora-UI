"use client"

import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

import type { plan } from "./data"

type Row = ReturnType<typeof plan>["rows"][number]

const clock = (minutes: number) => (minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h${minutes % 60 ? ` ${minutes % 60}` : ""}`)

/** A chapter and its place in time. `shown` is how many weeks the timeline has. */
export function ChapterRow({ row, number, weeks, shown }: { row: Row; number: number; weeks: number; shown: number }) {
  const { chapter } = row
  const scale = weeks / shown
  return (
    <AccordionItem value={chapter.id} className="border-foreground/10">
      <AccordionTrigger className="items-center gap-4 rounded-none py-4 text-base hover:no-underline sm:py-5">
        <span className="grid min-w-0 flex-1 items-center gap-x-6 gap-y-3 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
          <span className="flex min-w-0 items-baseline gap-4">
            <span className="w-5 shrink-0 font-heading text-2xl leading-none font-medium text-brand tabular-nums">{number}</span>
            <span className="min-w-0 flex-1">
              <span className="block font-heading text-xl leading-tight font-medium">{chapter.name}</span>
              <span className="mt-0.5 block text-sm font-normal text-pretty text-muted-foreground">{chapter.about}</span>
            </span>
          </span>
          <span className="relative block h-9 overflow-hidden max-lg:ml-9">
            <span
              className="absolute inset-0 origin-left transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(${row.from * scale * 100}%) scaleX(${row.part * scale})` }}
            >
              <span className="block h-2 rounded-xs bg-brand" />
            </span>
            <span className="absolute inset-0 transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(min(${row.from * scale * 100}%, calc(100% - 8.5rem)))` }}>
              <span className="absolute top-3.5 left-0 text-sm font-normal whitespace-nowrap text-muted-foreground tabular-nums">
                <span className="font-medium text-foreground">{row.date}</span> · {clock(row.minutes)}
              </span>
            </span>
          </span>
        </span>
      </AccordionTrigger>
      <AccordionContent className="pb-6 pl-9">
        <ol className="divide-y divide-foreground/10 rounded-lg bg-card ring-1 ring-foreground/10">
          {chapter.lessons.map((lesson, i) => (
            <li key={lesson.name} className="flex items-baseline gap-4 px-4 py-2.5">
              <span className="w-5 text-muted-foreground tabular-nums">{(number - 1) * 4 + i + 1}</span>
              <span className="min-w-0 flex-1 font-medium">{lesson.name}</span>
              <span className={lesson.kind === "Lesson" ? "text-muted-foreground max-sm:hidden" : "text-brand max-sm:hidden"}>{lesson.kind}</span>
              <span className="w-14 text-right text-muted-foreground tabular-nums">{lesson.minutes} min</span>
            </li>
          ))}
        </ol>
      </AccordionContent>
    </AccordionItem>
  )
}
