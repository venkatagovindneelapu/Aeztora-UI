"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

import { certificates } from "./data"
import { Seal } from "./seal"

export function LogosCheckedBy() {
  const [open, setOpen] = React.useState("iso")
  const current = certificates.find((item) => item.id === open) ?? certificates[0]

  return (
    <section
      aria-labelledby="logos-checked-by-title"
      className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="mx-auto w-full max-w-80 sm:max-w-md lg:max-w-none">
          <Seal petals={current.petals} turns={current.turns}>
            <div>
              <p className="text-lg leading-tight font-semibold tracking-tight text-balance sm:text-2xl">{current.name}</p>
              <p className="mt-1.5 text-xs text-muted-foreground sm:text-sm">until {current.until}</p>
            </div>
          </Seal>
        </div>

        <div>
          <h2
            id="logos-checked-by-title"
            className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            Do not take our word for it
          </h2>
          <p className="mt-4 max-w-lg text-pretty text-muted-foreground">
            Five outsiders checked Ledgerleaf this year. This is what each of them looked at, and what they did not.
          </p>

          <Accordion
            value={[open]}
            onValueChange={(value) => {
              if (value[0]) setOpen(`${value[0]}`)
            }}
            className="mt-8 border-y"
          >
            {certificates.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger className="items-center py-4 text-base hover:no-underline">
                  <span className="grid flex-1 gap-x-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-baseline">
                    <span className="font-medium">{item.name}</span>
                    <span
                      className={cn(
                        "text-sm font-normal text-muted-foreground transition-opacity duration-200",
                        item.id === open && "opacity-60"
                      )}
                    >
                      {item.short}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <p className="max-w-lg text-base text-pretty">{item.means}</p>
                  <p className="mt-3 max-w-lg text-pretty text-muted-foreground">
                    <span className="font-medium text-foreground">What it does not say.</span> {item.not}
                  </p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    {item.by}, {item.checked}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <Button variant="outline" size="lg" className="mt-8" nativeButton={false} render={<a href="#reports" />}>
            Ask for the full reports
          </Button>
        </div>
      </div>
    </section>
  )
}
