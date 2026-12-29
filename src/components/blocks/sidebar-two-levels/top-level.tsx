"use client"

import { motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto } from "@/lib/sample-photos"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { departments } from "./data"

/** First level: the departments, along the top. */
export function TopLevel({ open, onOpen }: { open: string; onOpen: (id: string) => void }) {
  const calm = useReducedMotion()
  return (
    <header className="flex shrink-0 flex-wrap items-center border-b bg-sidebar text-sm md:h-14 md:flex-nowrap">
      <p className="flex h-14 flex-1 items-center gap-2.5 px-4 font-semibold tracking-tight md:w-60 md:flex-none md:border-r md:px-5">
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" className="size-5">
          <path d="M3 9 12 3l9 6M4 20h16M6 10v7M10 10v7M14 10v7M18 10v7" />
        </svg>
        Tidewater Museum
      </p>
      <nav aria-label="Departments" className="order-last w-full overflow-x-auto border-t [scrollbar-width:none] md:order-none md:w-auto md:flex-1 md:border-t-0">
        <ul className="flex h-11 w-max px-2 md:h-14">
          {departments.map((department) => (
            <li key={department.id}>
              <button
                type="button"
                aria-current={open === department.id ? "true" : undefined}
                onClick={() => onOpen(department.id)}
                className="relative flex h-full items-center px-3 font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-[current]:text-foreground md:px-4"
              >
                {department.name}
                {open === department.id ? (
                  <motion.span
                    layoutId={calm ? undefined : "two-levels-top"}
                    transition={{ type: "spring", stiffness: 460, damping: 38 }}
                    className="absolute inset-x-3 -bottom-px h-0.5 bg-foreground md:inset-x-4"
                  />
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <span className="flex items-center gap-2.5 px-4">
        <span className="text-muted-foreground max-lg:sr-only">Saoirse Holm</span>
        <Avatar size="sm">
          <AvatarImage src={facePhoto("Saoirse Holm")} alt="" />
          <AvatarFallback>S</AvatarFallback>
        </Avatar>
      </span>
    </header>
  )
}
