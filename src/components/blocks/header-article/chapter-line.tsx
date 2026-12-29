"use client"

import { cn } from "@/lib/utils"

import type { Chapter } from "./use-article"

/** One piece of line per chapter, as long as the chapter is. Point at a piece to read its name, press it to go there. */
export function ChapterLine({ chapters, read, calm }: { chapters: Chapter[]; read: number[]; calm: boolean }) {
  const now = read.findIndex((part) => part < 1)

  return (
    <nav aria-label="Chapters" className="absolute inset-x-0 -bottom-px flex gap-1 px-4 sm:px-6 lg:px-8">
      {chapters.map((chapter, index) => (
        <a
          key={chapter.id}
          href={`#${chapter.id}`}
          aria-current={index === now ? "location" : undefined}
          onClick={(event) => {
            const head = document.getElementById(chapter.id)
            if (!head) return
            event.preventDefault()
            window.scrollTo({ top: head.getBoundingClientRect().top + window.scrollY - 96, behavior: calm ? "auto" : "smooth" })
            window.history.replaceState(null, "", `#${chapter.id}`)
          }}
          style={{ flexGrow: chapter.words }}
          className="group/part relative flex h-4 min-w-6 basis-0 items-end outline-none"
        >
          <span className="relative h-0.5 w-full overflow-hidden bg-border transition-[height] duration-150 group-hover/part:h-1.5 group-focus-visible/part:h-1.5 motion-reduce:transition-none">
            <span className="absolute inset-0 origin-left bg-brand" style={{ transform: `scaleX(${read[index] ?? 0})` }} />
          </span>
          <span
            className={cn(
              "pointer-events-none absolute top-full mt-2 bg-popover px-2.5 py-1.5 text-sm font-medium whitespace-nowrap text-popover-foreground opacity-0 shadow-floating ring-1 ring-foreground/10 transition-opacity duration-150 group-hover/part:opacity-100 group-focus-visible/part:opacity-100",
              index > chapters.length / 2 ? "right-0" : "left-0"
            )}
          >
            {chapter.name}
          </span>
        </a>
      ))}
    </nav>
  )
}
