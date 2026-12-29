"use client"

import * as React from "react"
import { SearchIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { AskBar } from "./ask-bar"
import { links } from "./data"
import { OrielMark } from "./oriel-mark"
import { PhoneMenu } from "./phone-menu"

export function HeaderAsk({ current = "start" }: { current?: string }) {
  const [asking, setAsking] = React.useState(false)
  const opener = React.useRef<HTMLButtonElement>(null)
  const calm = useReducedMotion()

  // The slash key opens the field from anywhere, unless someone is typing.
  React.useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement
      if (event.key !== "/" || event.ctrlKey || event.metaKey || target.closest("input, textarea, [contenteditable=true]")) return
      event.preventDefault()
      setAsking(true)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  function close() {
    setAsking(false)
    requestAnimationFrame(() => opener.current?.focus())
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <a href="#start" className="flex items-center gap-2 rounded-md font-heading text-lg font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <OrielMark className="size-6 text-brand" />
          Oriel
        </a>

        <nav aria-label="Main" className={cn("ml-6 hidden items-center gap-1", !asking && "md:flex")}>
          {links.map((link) => (
            <a
              key={link.path}
              href={`#${link.path}`}
              aria-current={link.path === current ? "page" : undefined}
              className="relative rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:text-foreground aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-2.5 aria-[current=page]:after:-bottom-[15px] aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-brand"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {!asking && (
            <motion.button
              ref={opener}
              type="button"
              layoutId={calm ? undefined : "header-ask-field"}
              onClick={() => setAsking(true)}
              className="flex h-9 items-center gap-2 rounded-lg border border-input bg-card px-3 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 max-lg:size-9 max-lg:justify-center max-lg:px-0 lg:w-60"
            >
              <SearchIcon aria-hidden className="size-4" />
              <span className="max-lg:sr-only">Ask Oriel anything</span>
              <Kbd className="ml-auto max-lg:hidden">/</Kbd>
            </motion.button>
          )}
          <Button size="lg" className={cn("max-sm:hidden", asking && "hidden")} nativeButton={false} render={<a href="#chat" />}>
            Open the app
          </Button>
          <PhoneMenu current={current} />
        </div>

        <AnimatePresence>{asking && <AskBar key="ask" calm={calm} onClose={close} />}</AnimatePresence>
      </div>
    </header>
  )
}
