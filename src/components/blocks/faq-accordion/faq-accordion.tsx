"use client"

import * as React from "react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { CopyButton } from "@/components/ui/copy-button"

import { HelpCard } from "./help-card"
import { questions } from "./questions"
import { useHash } from "./use-hash"

export function FaqAccordion() {
  const hash = useHash()
  // What people opened by hand, and the address it happened at. A new address starts over.
  const [chosen, setChosen] = React.useState<{ hash: string; ids: string[] }>()

  const linked = questions.find((item) => item.id === hash)
  const open =
    chosen?.hash === hash ? chosen.ids : [linked?.id ?? questions[0].id]

  return (
    <section
      aria-labelledby="faq-title"
      className="w-full bg-background text-foreground"
    >
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.7fr] lg:px-8">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2
            id="faq-title"
            className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            Before your first box
          </h2>
          <p className="mt-3 max-w-sm text-base text-pretty text-muted-foreground">
            What people ask us most in the week they sign up.
          </p>
          <HelpCard className="mt-8 hidden lg:block" />
        </div>

        <Accordion
          multiple
          value={open}
          onValueChange={(ids) => setChosen({ hash, ids: ids as string[] })}
          className="border-y"
        >
          {questions.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              id={item.id}
              className="scroll-mt-24"
            >
              <AccordionTrigger className="py-4 text-base hover:no-underline [&>svg]:mt-1">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="grid max-w-prose gap-3 pb-5 sm:pr-8 text-[0.9375rem] leading-relaxed text-pretty text-muted-foreground [&_p:not(:last-child)]:mb-0">
                {item.answer}
                <CopyButton
                  value={() =>
                    `${window.location.href.split("#")[0]}#${item.id}`
                  }
                  copiedText="Link copied"
                  size="sm"
                  className="-ml-2 w-fit text-muted-foreground"
                >
                  Copy link to this answer
                </CopyButton>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <HelpCard className="lg:hidden" />
      </div>
    </section>
  )
}
