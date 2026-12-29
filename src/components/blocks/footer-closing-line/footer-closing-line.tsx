"use client"

import * as React from "react"
import { ArrowUpRightIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/** The sentence, cut into plain words and words that lead somewhere. */
const line: { text: string; href?: string; note?: string; fact?: string }[] = [
  { text: "See " },
  { text: "forty-six gardens", href: "#gardens", fact: "46", note: "From a roof of nine square metres to a hospital park. The newest opened in November." },
  { text: ", read " },
  { text: "why we plant in winter", href: "#winter", fact: "8 min", note: "An essay with a planting list, a spade and one good argument." },
  { text: ", meet " },
  { text: "the eleven of us", href: "#people", fact: "11", note: "Seven gardeners, three who draw and Maud, who keeps the dates." },
  { text: ", or " },
  { text: "show us your mud", href: "#start", fact: "2 days", note: "Send three photos. You hear within two days whether we are the right people." },
  { text: "." },
]

const small = [
  { text: "hello@veldenvoss.example", href: "mailto:hello@veldenvoss.example" },
  { text: "+32 9 555 01 42", href: "tel:+3295550142" },
  { text: "Photos", href: "#photos" },
  { text: "Privacy", href: "#privacy" },
]

const ring = "rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

export function FooterClosingLine() {
  const calm = useReducedMotion()
  const [at, setAt] = React.useState<number | null>(null)
  const shown = at === null ? null : line[at]

  return (
    <footer className="w-full border-t bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-6 sm:px-6 sm:pt-32 lg:px-8">
        <p
          className="font-heading text-[2.6rem]/[1.12] font-semibold tracking-[-0.035em] text-pretty sm:text-6xl/[1.1] lg:text-8xl/[1.06]"
          onPointerLeave={() => setAt(null)}
        >
          {line.map((part, index) =>
            part.href ? (
              <a
                key={part.text}
                href={part.href}
                onPointerEnter={() => setAt(index)}
                onFocus={() => setAt(index)}
                onBlur={() => setAt(null)}
                className={cn(
                  "underline decoration-foreground/25 decoration-[0.045em] underline-offset-[0.12em] transition-[color,text-decoration-color,text-decoration-thickness] duration-250 [text-decoration-skip-ink:none] motion-reduce:transition-none",
                  ring,
                  at === index && "decoration-brand decoration-[0.09em]",
                  at !== null && at !== index && "text-muted-foreground/70 decoration-foreground/10"
                )}
              >
                {part.text}
              </a>
            ) : (
              <span key={part.text} className={cn("transition-colors duration-250 motion-reduce:transition-none", at === null ? "text-muted-foreground" : "text-muted-foreground/70")}>
                {part.text}
              </span>
            )
          )}
        </p>

        {/* What waits behind the word. It has a fixed height, so the page stays still. */}
        <div aria-live="polite" className="relative mt-14 h-22 overflow-hidden border-t sm:mt-24 sm:h-16">
          <AnimatePresence initial={false}>
            <motion.div
              key={at ?? "rest"}
              initial={{ y: calm ? 0 : "60%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: calm ? 0 : "-60%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              className="absolute inset-0 flex items-start gap-5 pt-4 sm:items-center sm:pt-0"
            >
              <span className="w-18 shrink-0 font-heading text-xl font-semibold tracking-tight tabular-nums sm:w-28 sm:text-2xl">{shown?.fact ?? "2009"}</span>
              <span className="min-w-0 flex-1 text-sm text-pretty text-muted-foreground sm:text-base">
                {shown?.note ?? "Veld & Voss has made gardens in and around Ghent since then. None of them needs a sprinkler."}
              </span>
              {shown ? <ArrowUpRightIcon aria-hidden className="size-5 shrink-0" /> : null}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 border-t pt-4 text-sm">
          <a href="#home" className={`mr-auto flex min-h-8 items-center font-medium ${ring}`}>
            Veld & Voss
          </a>
          {small.map((one) => (
            <a key={one.text} href={one.href} className={`flex min-h-8 items-center text-muted-foreground transition-colors hover:text-foreground ${ring}`}>
              {one.text}
            </a>
          ))}
          <span className="flex min-h-8 items-center text-muted-foreground">© 2026</span>
        </div>
      </div>
    </footer>
  )
}
