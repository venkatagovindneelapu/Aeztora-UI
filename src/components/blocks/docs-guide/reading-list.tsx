"use client"

import * as React from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"
import { sections } from "./data"

/** The parts of this page. The mark follows the part you are reading. */
export function ReadingList() {
  const [open, setOpen] = React.useState(sections[0].id)

  React.useEffect(() => {
    const parts = sections.map((section) => document.getElementById(section.id)).filter((part) => part !== null)
    const read = () => {
      const last = parts.findLast((part) => part.getBoundingClientRect().top < window.innerHeight * 0.35)
      setOpen((last ?? parts[0])?.id ?? sections[0].id)
    }
    read()
    window.addEventListener("scroll", read, { passive: true })
    return () => window.removeEventListener("scroll", read)
  }, [])

  return (
    <nav aria-label="On this page" className="text-sm">
      <h2 className="font-medium">On this page</h2>
      <ul className="mt-2 border-l">
        {sections.map((section) => (
          <li key={section.id} className="relative">
            {open === section.id ? <motion.span layoutId="docs-guide-mark" className="absolute inset-y-0 -left-px w-px bg-brand" transition={{ type: "spring", bounce: 0.1, duration: 0.35 }} /> : null}
            <a href={`#${section.id}`} aria-current={open === section.id ? "location" : undefined} className={cn("flex min-h-8 items-center py-1 pl-3 leading-snug outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50", open === section.id ? "text-foreground" : "text-muted-foreground")}>
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
