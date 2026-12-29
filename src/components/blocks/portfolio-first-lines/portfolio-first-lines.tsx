"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { PlusIcon } from "lucide-react"

import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { kinds, minutes, orders, pieces, sizeOf } from "./data"

export function PortfolioFirstLines() {
  const [kind, setKind] = React.useState<(typeof kinds)[number]>("Everything")
  const [order, setOrder] = React.useState("new")
  const [open, setOpen] = React.useState<string | null>("lift")
  const calm = useReducedMotion()
  const shown = pieces.filter((piece) => kind === "Everything" || piece.kind === kind).sort((a, b) => (order === "short" ? a.words - b.words : b.year - a.year))

  const reading = shown.some((piece) => piece.id === open)

  return (
    <section aria-labelledby="portfolio-first-lines-title" className="w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2 id="portfolio-first-lines-title" className="font-heading text-xl font-semibold tracking-tight">
              Nuala Fay writes
            </h2>
            <p className="text-muted-foreground">These are only the first sentences. Press one and it goes on.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <SegmentedControl aria-label="Kind of text" value={kind} onValueChange={(value) => setKind(value as (typeof kinds)[number])}>
              {kinds.map((item) => (
                <SegmentedControlItem key={item} value={item}>
                  {item}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <NativeSelect aria-label="Order" value={order} onChange={(event) => setOrder(event.target.value)}>
              {orders.map((item) => (
                <NativeSelectOption key={item.id} value={item.id}>
                  {item.name}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
        </div>

        <ol className="mt-10 border-t">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((piece) => {
              const on = piece.id === open
              return (
                <motion.li
                  key={piece.id}
                  layout={calm ? false : "position"}
                  initial={calm ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: calm ? 0 : 0.12 } }}
                  transition={{ duration: 0.35, ease: [0.3, 0.8, 0.3, 1] }}
                  className="border-b"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={on}
                      onClick={() => setOpen(on ? null : piece.id)}
                      className={cn(
                        "group flex w-full items-start gap-6 py-6 text-left font-heading font-semibold tracking-tight text-balance outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:py-8",
                        sizeOf(piece.first),
                        reading && !on ? "text-muted-foreground hover:text-foreground" : "",
                        "leading-[1.05] sm:tracking-[-0.035em]"
                      )}
                    >
                      <span className="flex-1">{piece.first}</span>
                      <PlusIcon aria-hidden className={cn("mt-1 size-6 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:text-foreground motion-reduce:transition-none sm:mt-3", on && "rotate-45")} strokeWidth={1.5} />
                    </button>
                  </h3>
                  <div inert={!on} className={cn("grid", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]", !calm && "transition-[grid-template-rows] duration-400 ease-[cubic-bezier(.3,.8,.3,1)]")}>
                    <div className="overflow-hidden">
                      <div className="grid gap-x-12 gap-y-6 pb-10 md:grid-cols-[minmax(0,1fr)_16rem]">
                        <p className="max-w-3xl text-lg leading-relaxed text-pretty sm:text-2xl sm:leading-relaxed">
                          {piece.next}
                          <span aria-hidden className="ml-1 inline-block h-[1em] w-0.5 translate-y-0.5 bg-brand" />
                        </p>
                        <dl className="space-y-1 self-end text-sm">
                          <dt className="sr-only">Title</dt>
                          <dd className="font-heading text-lg font-semibold tracking-tight">{piece.title}</dd>
                          <dt className="sr-only">Published</dt>
                          <dd className="text-muted-foreground tabular-nums">
                            {piece.where}, {piece.year}
                          </dd>
                          <dd className="pt-2">
                            <a href={`#${piece.id}`} className="font-medium underline underline-offset-4 outline-none hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50">
                              Read all of it, {minutes(piece.words)} minutes
                            </a>
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ol>
      </div>
    </section>
  )
}
