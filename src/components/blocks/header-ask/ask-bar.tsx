"use client"

import * as React from "react"
import { ArrowUpRightIcon, CornerDownLeftIcon, MessageSquareIcon, SearchIcon, XIcon } from "lucide-react"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { find } from "./data"

/** The menu makes room for one long field. Suggestions sit under it and narrow down while you type. */
export function AskBar({ calm, onClose }: { calm: boolean; onClose: () => void }) {
  const [query, setQuery] = React.useState("")
  const box = React.useRef<HTMLDivElement>(null)
  const found = find(query)

  React.useEffect(() => {
    box.current?.querySelector("input")?.focus()
    function onPress(event: PointerEvent) {
      if (!box.current?.contains(event.target as Node)) onClose()
    }
    document.addEventListener("pointerdown", onPress)
    return () => document.removeEventListener("pointerdown", onPress)
  }, [onClose])

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") return onClose()
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0
    if (!step) return
    event.preventDefault()
    const stops = [...(box.current?.querySelectorAll<HTMLElement>("input, [data-suggestion]") ?? [])]
    stops[(stops.indexOf(document.activeElement as HTMLElement) + step + stops.length) % stops.length]?.focus()
  }

  return (
    <motion.div
      ref={box}
      onKeyDown={onKeyDown}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      className="absolute inset-x-4 top-3 z-10 sm:inset-x-6 md:right-8 md:left-36 lg:right-8"
    >
      <motion.form
        role="search"
        layoutId={calm ? undefined : "header-ask-field"}
        transition={{ type: "spring", stiffness: 420, damping: 38 }}
        onSubmit={(event) => {
          event.preventDefault()
          box.current?.querySelector<HTMLElement>("[data-ask]")?.click()
          onClose()
        }}
        className="flex h-10 items-center gap-2 rounded-lg border border-ring bg-card pr-1 pl-3 shadow-floating"
      >
        <SearchIcon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Ask Oriel anything"
          placeholder="Ask anything, or look for a page"
          className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
        />
        <Button size="sm" className="h-8" nativeButton={false} render={<a href="#chat" data-ask="" />}>
          Ask
          <CornerDownLeftIcon data-icon="inline-end" />
        </Button>
        <Button type="button" size="icon" variant="ghost" aria-label="Close" onClick={onClose}>
          <XIcon />
        </Button>
      </motion.form>

      <motion.div
        initial={calm ? false : { opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, delay: 0.08 }}
        className="mt-2 rounded-xl bg-muted p-1 shadow-overlay ring-1 ring-foreground/10"
      >
        <ul className="grid gap-px rounded-lg bg-card p-1 ring-1 ring-foreground/10 sm:grid-cols-2">
          {found.map((item) => (
            <li key={item.text}>
              <a
                data-suggestion=""
                href={item.href}
                onClick={onClose}
                className="flex min-h-10 items-center gap-2.5 rounded-md px-2.5 py-2 text-sm outline-none hover:bg-muted focus-visible:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
              >
                {item.kind === "Ask" ? <MessageSquareIcon aria-hidden className="size-4 shrink-0 text-brand" /> : <ArrowUpRightIcon aria-hidden className="size-4 shrink-0 text-muted-foreground" />}
                <span className="min-w-0 flex-1">{item.text}</span>
                <span className="text-xs text-muted-foreground">{item.kind}</span>
              </a>
            </li>
          ))}
          {!found.length && <li className="px-2.5 py-3 text-sm text-muted-foreground sm:col-span-2">Nothing on this site matches. Press Enter and Oriel answers it.</li>}
        </ul>
        <p className="px-3 pt-2 pb-1 text-xs text-muted-foreground">Questions open in a new chat. You do not need an account for the first ten.</p>
      </motion.div>
    </motion.div>
  )
}
