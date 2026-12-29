"use client"

import * as React from "react"
import { motion } from "motion/react"
import { SearchIcon, SearchXIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"
import { search, things, tries, type Reach } from "./search"

export function DemoForgivingSearch() {
  const [text, setText] = React.useState("ketel")
  const [reach, setReach] = React.useState<Reach>("kind")
  const calm = useReducedMotion()
  const asked = text.trim() !== ""
  const hits = search(text, things, reach)
  const strict = search(text, things, "strict").length
  const none = asked && !hits.length
  const rest = things.filter((thing) => !hits.some((hit) => hit.thing === thing))
  const wall = [...hits, ...rest.map((thing) => ({ thing, score: 0, why: "" }))]

  return (
    <section className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <h2 className="text-lg font-medium text-balance">Spell it wrong. It knows what you mean.</h2>
          <SegmentedControl aria-label="How forgiving" value={reach} onValueChange={(value) => setReach(value as Reach)}>
            <SegmentedControlItem value="strict">Strict</SegmentedControlItem>
            <SegmentedControlItem value="kind">Forgiving</SegmentedControlItem>
            <SegmentedControlItem value="loose">Very forgiving</SegmentedControlItem>
          </SegmentedControl>
        </div>

        <label className="mt-6 flex items-center gap-3 border-b-2 border-foreground transition-colors focus-within:border-brand sm:gap-6">
          <SearchIcon className="size-7 shrink-0 text-muted-foreground sm:size-14" aria-hidden />
          <input
            type="search"
            aria-label="Search the shop"
            value={text}
            spellCheck={false}
            autoComplete="off"
            placeholder="Try a wrong word"
            onChange={(event) => setText(event.target.value)}
            className="h-20 w-full min-w-0 appearance-none bg-transparent font-heading text-4xl font-semibold tracking-tight outline-none placeholder:text-muted-foreground/50 sm:h-32 sm:text-8xl"
          />
        </label>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {tries.map((item) => (
              <Button key={item} size="sm" variant={item === text ? "secondary" : "outline"} aria-pressed={item === text} onClick={() => setText(item)}>
                {item}
              </Button>
            ))}
          </div>
          <p role="status" className="text-sm text-muted-foreground">
            {asked ? `${hits.length} found. A strict search finds ${strict || "nothing"}.` : `All ${things.length} things in the shop.`}
          </p>
        </div>

        <ul className="mt-8 grid grid-flow-dense grid-cols-3 gap-1.5 sm:grid-cols-6 sm:gap-2 lg:grid-cols-8">
          {none ? (
            <li className="col-span-3 row-span-3 flex flex-col justify-end border border-dashed p-5 sm:p-7">
              <SearchXIcon className="mb-auto size-8 text-muted-foreground" aria-hidden />
              <p className="font-heading text-2xl font-semibold tracking-tight">Nothing is close enough</p>
              <p className="mt-1.5 text-sm text-pretty text-muted-foreground">{reach === "loose" ? "Try another word for it." : "Let the search be more forgiving, or try another word."}</p>
              {reach === "loose" ? null : (
                <Button variant="outline" className="mt-4 w-fit" onClick={() => setReach(reach === "strict" ? "kind" : "loose")}>
                  Be more forgiving
                </Button>
              )}
            </li>
          ) : null}
          {wall.map(({ thing, score, why }, i) => {
            const first = i === 0 && !none
            const found = score > 0
            return (
              <motion.li
                key={thing.name}
                layout={!calm}
                transition={{ type: "spring", bounce: 0.1, duration: 0.55 }}
                aria-hidden={asked && !found ? true : undefined}
                className={cn("relative aspect-square overflow-hidden bg-muted", first && "col-span-3 row-span-3", found && !first && "ring-2 ring-foreground ring-inset", i > (none ? 11 : 12) && "max-sm:hidden")}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <motion.img layout={!calm} src={samplePhoto(thing.photo)} alt="" className={cn("size-full object-cover transition-[opacity,filter] duration-300", asked && !found && "opacity-25 grayscale")} />
                {found || (!asked && first) ? (
                  <motion.span layout={calm ? false : "position"} className={cn("absolute inset-x-0 bottom-0 flex flex-col bg-background", first ? "p-3 sm:flex-row sm:items-end sm:justify-between sm:p-4" : "p-1.5 text-xs leading-tight sm:p-2")}>
                    <span>
                      <span className={cn("block font-medium", first && "font-heading text-xl leading-tight font-semibold tracking-tight sm:text-3xl")}>{thing.name}</span>
                      <span className={cn("block", found ? "text-brand" : "text-muted-foreground", first && "mt-0.5 text-sm")}>{found ? why : "In stock"}</span>
                    </span>
                    {first ? <span className="text-lg font-medium tabular-nums">${thing.price}</span> : null}
                  </motion.span>
                ) : null}
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
