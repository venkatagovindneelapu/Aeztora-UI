"use client"

import * as React from "react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetBody, SheetContent, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

import { facts } from "./data"

/** The drawer: one answer at a time, with the way to the next one. Arrow keys work too. */
export function QuestionDrawer({
  open,
  onOpenChange,
  at,
  onMove,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  at: number
  onMove: (at: number) => void
}) {
  const fact = facts[at]
  const move = (step: number) => onMove((at + step + facts.length) % facts.length)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        size="lg"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1)
          if (event.key === "ArrowLeft") move(-1)
        }}
      >
        <SheetHeader className="p-5 pr-14 sm:p-6 sm:pr-14">
          <p className="text-sm text-muted-foreground">
            {fact.label}: <span className="text-foreground tabular-nums">{fact.value}</span>
          </p>
          <div aria-hidden className="mt-3 flex gap-1">
            {facts.map((item, index) => (
              <span key={item.id} className={cn("h-0.5 flex-1 transition-colors duration-200", index === at ? "bg-foreground" : "bg-foreground/15")} />
            ))}
          </div>
        </SheetHeader>
        <SheetBody className="p-5 sm:p-6">
          <div key={fact.id} aria-live="polite" className="animate-in duration-250 fade-in slide-in-from-right-4 motion-reduce:animate-none">
            <SheetTitle className="font-heading text-2xl/[1.15] font-semibold tracking-tight text-balance sm:text-[2rem]/[1.12]">{fact.question}</SheetTitle>
            <p className="mt-4 text-base/7 text-pretty text-muted-foreground">{fact.answer}</p>
            {fact.rows && (
              <dl className="mt-6 border-t text-[0.9375rem]">
                {fact.rows.map((row) => (
                  <div key={row.name} className="flex justify-between gap-4 border-b py-2.5 last:font-medium">
                    <dt>{row.name}</dt>
                    <dd className="tabular-nums">{row.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {fact.note && <p className="mt-6 border-l-2 border-brand pl-4 text-[0.9375rem]/6 text-pretty">{fact.note}</p>}
          </div>
        </SheetBody>
        <SheetFooter className="flex-row items-center justify-between sm:px-6">
          <p className="text-sm text-muted-foreground tabular-nums">
            {at + 1} of {facts.length}
          </p>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => move(-1)}>
              <ArrowLeftIcon />
              Back
            </Button>
            <Button onClick={() => move(1)}>
              Next question
              <ArrowRightIcon />
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
