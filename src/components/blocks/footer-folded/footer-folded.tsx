"use client"

import * as React from "react"
import { ArrowUpIcon, PlusIcon } from "lucide-react"
import { motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { folds } from "./data"

const ring = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

/** A footer that is one line high until someone needs it. `defaultOpen` is the name of the fold that starts open. */
export function FooterFolded({ defaultOpen }: { defaultOpen?: string }) {
  const calm = useReducedMotion()
  const id = React.useId()
  const root = React.useRef<HTMLElement>(null)
  const [open, setOpen] = React.useState<string | null>(defaultOpen ?? null)
  const at = folds.findIndex((one) => one.name === open)
  const fold = folds[at]

  const choose = (name: string) => {
    const next = open === name ? null : name
    setOpen(next)
    // The sheet grows below the line, so the page follows it down.
    if (next) requestAnimationFrame(() => root.current?.scrollIntoView({ block: "end", behavior: calm ? "auto" : "smooth" }))
  }

  return (
    <footer
      ref={root}
      className="w-full overflow-hidden border-t bg-background text-foreground"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return
        document.getElementById(`${id}-${at}`)?.focus()
        setOpen(null)
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-5 md:h-16 md:flex-nowrap lg:gap-x-8">
          <a href="#home" className={cn("flex h-14 items-center gap-2.5 rounded-sm font-heading text-base font-semibold tracking-tight max-md:flex-1", ring)}>
            {/* A sheet folded in three. */}
            <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-2">
              <path d="M3 6l6-2v14l-6 2ZM9 4l6 2v14l-6-2M15 6l6-2v14l-6 2" />
            </svg>
            Drievoud
          </a>
          <div role="group" aria-label="Footer sections" className="order-last grid w-full grid-cols-5 border-t max-md:-mx-4 max-md:w-screen md:order-none md:flex md:h-full md:w-auto md:flex-1 md:border-t-0">
            {folds.map((one, index) => {
              const active = one.name === open
              return (
                <button
                  key={one.name}
                  id={`${id}-${index}`}
                  type="button"
                  aria-expanded={active}
                  aria-controls={`${id}-sheet`}
                  onClick={() => choose(one.name)}
                  className={cn(
                    "relative flex h-12 min-w-0 items-center justify-center gap-1.5 text-[0.8rem] font-medium transition-colors md:h-full md:px-3 md:text-sm lg:px-4",
                    ring,
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {one.name}
                  <PlusIcon aria-hidden className={cn("size-3.5 transition-transform duration-200 max-md:hidden motion-reduce:transition-none", active && "rotate-45")} />
                  {active ? (
                    <motion.span
                      aria-hidden
                      layoutId={`${id}-line`}
                      transition={calm ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 38 }}
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-foreground"
                    />
                  ) : null}
                </button>
              )
            })}
          </div>
          <p className="text-xs whitespace-nowrap text-muted-foreground">© 2026, Leiden</p>
          <button
            type="button"
            aria-label="Back to the top"
            onClick={() => window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" })}
            className={cn("group/up -ml-1 flex size-9 shrink-0 items-center justify-center rounded-md border bg-card shadow-control transition-colors hover:bg-muted", ring)}
          >
            <ArrowUpIcon className="size-4 transition-transform duration-200 group-hover/up:-translate-y-0.5 motion-reduce:transition-none" />
          </button>
        </div>
      </div>

      <div id={`${id}-sheet`} hidden={!fold} className="border-t">
        {fold ? (
          <motion.div
            key={fold.name}
            initial={calm ? false : { y: -36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            className="mx-auto grid max-w-7xl gap-x-12 gap-y-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:px-8 lg:py-14"
          >
            <div>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance lg:text-4xl">{fold.title}</h2>
              <p className="max-w-sm pt-2 text-sm text-pretty text-muted-foreground">{fold.text}</p>
            </div>
            <ul className="grid gap-x-8 border-t sm:grid-cols-2 lg:grid-cols-3">
              {fold.links.map((link) => (
                <li key={link.name} className="border-b">
                  <a href={link.href} className={cn("group/link flex min-h-14 flex-col justify-center py-2 text-sm", ring)}>
                    <span className="font-medium underline-offset-4 group-hover/link:underline">{link.name}</span>
                    <span className="truncate text-xs text-muted-foreground">{link.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </div>
    </footer>
  )
}
