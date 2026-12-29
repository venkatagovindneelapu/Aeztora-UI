"use client"

import * as React from "react"
import { motion, useMotionValueEvent, useScroll } from "motion/react"

import { cn } from "@/lib/utils"

import { links, studio } from "./data"
import { PhoneMenu } from "./phone-menu"

/** A header cut into cells. It leaves on the way down and is back at the first move up. */
export function HeaderCells({
  current = "home",
}: {
  /** The path of the open page. */
  current?: string
}) {
  const { scrollY } = useScroll()
  const [away, setAway] = React.useState(false)

  useMotionValueEvent(scrollY, "change", (now) => {
    const before = scrollY.getPrevious() ?? 0
    if (Math.abs(now - before) > 2) setAway(now > before && now > 120)
  })

  return (
    <motion.header
      initial={false}
      animate={{ y: away ? "-101%" : "0%" }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      onFocus={() => setAway(false)}
      className="sticky top-0 z-40 flex h-16 w-full items-stretch justify-between border-b bg-background text-foreground md:grid md:grid-cols-[1.6fr_1fr_1fr_1.3fr]"
    >
      <a
        href="#home"
        aria-label="Klonk, start page"
        className="group/home flex items-center gap-3 px-4 outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset sm:px-6"
      >
        <span className="font-heading text-2xl leading-none font-semibold tracking-tight uppercase">{studio}</span>
        <span
          aria-hidden
          className="size-3 bg-brand transition-transform duration-200 group-hover/home:scale-x-[3] group-hover/home:translate-x-3 motion-reduce:transition-none"
        />
      </a>

      <nav aria-label="Main" className="col-span-3 grid grid-cols-subgrid max-md:hidden">
        {links.map((link) => {
          const open = link.path === current || link.also.includes(current)
          const last = link.path === "contact"
          return (
            <a
              key={link.path}
              href={`#${link.path}`}
              aria-current={open ? "page" : undefined}
              className={cn(
                "group/cell relative isolate flex items-center justify-between gap-4 overflow-hidden border-l px-5 outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset",
                open && "bg-foreground text-background",
                last && !open && "bg-brand text-brand-foreground"
              )}
            >
              {!open ? (
                <span
                  aria-hidden
                  className="absolute inset-0 -z-1 origin-bottom scale-y-0 bg-foreground transition-transform duration-200 ease-out group-hover/cell:scale-y-100 motion-reduce:transition-none"
                />
              ) : null}
              <span className={cn("text-lg font-semibold tracking-tight", !open && "group-hover/cell:text-background")}>
                {link.name}
              </span>
              <span
                className={cn(
                  "text-sm tabular-nums max-lg:hidden",
                  !open && !last && "text-muted-foreground",
                  !open && "group-hover/cell:text-background"
                )}
              >
                {link.fact}
              </span>
            </a>
          )
        })}
      </nav>

      <PhoneMenu current={current} />
    </motion.header>
  )
}
