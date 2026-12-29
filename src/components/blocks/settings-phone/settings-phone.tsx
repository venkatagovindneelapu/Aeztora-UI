"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"

import { first, groups, pageOf, type PageId } from "./data"
import { NextTram } from "./next-tram"
import { Page } from "./page"
import { Rows } from "./rows"

export function SettingsPhone() {
  const still = useReducedMotion()
  const [state, setState] = React.useState(first)
  // On a phone the list and a page take turns. On a wide screen a page is always open.
  const [open, setOpen] = React.useState<PageId | null>(null)
  const [last, setLast] = React.useState<PageId>("stop")
  const heading = React.useRef<HTMLHeadingElement>(null)
  const list = React.useRef<HTMLDivElement>(null)
  const page = pageOf(open ?? last)

  function go(id: PageId) {
    setOpen(id)
    setLast(id)
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }))
  }

  function back() {
    setOpen(null)
    requestAnimationFrame(() => list.current?.querySelector<HTMLElement>(`[data-page=${last}]`)?.focus({ preventScroll: true }))
  }

  return (
    <div className="mx-auto w-full max-w-6xl overflow-x-clip px-4 py-8 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto grid max-w-md items-start gap-x-10 gap-y-8 lg:max-w-none lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div
          ref={list}
          className={cn(
            "grid gap-7 transition-[transform,opacity] duration-300 max-lg:col-start-1 max-lg:row-start-1 motion-reduce:transition-none",
            open && "max-lg:invisible max-lg:-translate-x-1/4 max-lg:opacity-0"
          )}
        >
          <h1 className="font-heading text-4xl font-semibold tracking-tight">Settings</h1>
          <div className="lg:hidden">
            <NextTram state={state} />
          </div>
          {groups.map((group) => (
            <Rows key={group.name} title={group.name}>
              {group.pages.map((item) => {
                const here = item.id === page.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-page={item.id}
                    onClick={() => go(item.id)}
                    className={cn(
                      "flex min-h-14 w-full items-center gap-3.5 px-4 py-2.5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted",
                      here && "lg:bg-muted"
                    )}
                  >
                    <item.icon aria-hidden className="size-5 shrink-0 text-muted-foreground" />
                    <span className="flex-1 font-medium">{item.name}</span>
                    <span className="truncate text-sm text-muted-foreground">{item.now(state)}</span>
                    <ChevronRightIcon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                  </button>
                )
              })}
            </Rows>
          ))}
        </div>

        <div
          className={cn(
            "min-w-0 transition-[transform,opacity] duration-300 max-lg:col-start-1 max-lg:row-start-1 motion-reduce:transition-none",
            !open && "max-lg:invisible max-lg:translate-x-full max-lg:opacity-0"
          )}
        >
          <Button variant="ghost" size="lg" aria-label="Back to Settings" className="mb-1 -ml-2.5 h-11 text-base lg:hidden" onClick={back}>
            <ChevronLeftIcon data-icon="inline-start" />
            Settings
          </Button>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={page.id}
              initial={{ opacity: 0, x: still ? 0 : 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <h2 ref={heading} tabIndex={-1} className="mb-6 font-heading text-3xl font-semibold tracking-tight outline-none lg:text-2xl lg:leading-10">
                {page.name}
              </h2>
              <Page id={page.id} state={state} onChange={(values) => setState({ ...state, ...values })} />
            </motion.div>
          </AnimatePresence>
          <div className={cn("mt-8 lg:hidden", !open && "hidden")}>
            <NextTram state={state} />
          </div>
        </div>

        <div className="hidden lg:sticky lg:top-8 lg:block lg:pt-16">
          <NextTram state={state} />
        </div>
      </div>
    </div>
  )
}
