"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { facts, judge, photo, verdicts } from "./data"

export function ComparisonWhenNot() {
  const [chosen, setChosen] = React.useState<string[]>(["sleep", "family"])
  const calm = useReducedMotion()
  const { verdict, against, pro, con } = judge(chosen)

  return (
    <section
      aria-labelledby="comparison-when-not-title"
      className="w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <h2 id="comparison-when-not-title" className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
          Should you buy the Morrow hand grinder?
        </h2>

        <div
          className={cn(
            "mt-6 grid transition-colors duration-500 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_24rem]",
            verdict === "yes" ? "bg-brand text-brand-foreground" : verdict === "no" ? "bg-foreground text-background" : "bg-muted text-foreground"
          )}
        >
          <div className="relative h-[34vw] max-h-108 min-h-32 overflow-hidden" aria-hidden>
            <p className="absolute top-4 right-6 left-6 text-lg font-medium tracking-tight max-sm:hidden lg:top-6 lg:left-8">
              {verdict === "no" ? `Because: ${against?.text}` : verdict === "yes" ? "Because it fits how you live" : "Because it could go either way"}
            </p>
            <AnimatePresence initial={false}>
              <motion.p
                key={verdict}
                className="absolute bottom-[0.02em] left-[0.07em] font-heading text-[clamp(8rem,33vw,26rem)] leading-[0.98] font-semibold tracking-[-0.07em] whitespace-nowrap lg:text-[clamp(8rem,25vw,23rem)]"
                initial={calm ? { opacity: 0 } : { y: "100%" }}
                animate={calm ? { opacity: 1 } : { y: 0 }}
                exit={calm ? { opacity: 0 } : { y: "-100%" }}
                transition={{ duration: calm ? 0 : 0.5, ease: [0.3, 0, 0.1, 1] }}
              >
                {verdicts[verdict]}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="relative min-h-56 lg:min-h-0">
            <img src={photo.src} alt={photo.alt} className="absolute inset-0 size-full object-cover" />
          </div>
        </div>

        <div className="mt-6 grid items-start gap-x-12 gap-y-4 md:grid-cols-[minmax(0,1fr)_auto]">
          <p role="status" className="min-h-[4.2em] max-w-3xl text-xl leading-snug font-medium tracking-tight text-pretty sm:min-h-[2.8em] sm:text-2xl">
            <span className="sr-only">{verdicts[verdict]}. </span>
            {verdict === "yes"
              ? "You are who we made it for. 30 grams in 40 seconds, and nobody wakes up."
              : verdict === "maybe"
                ? against
                  ? "It is close. Borrow one for a week, we lend them from Leith and Utrecht."
                  : "Tell us a little more about how you drink your coffee."
                : against?.instead}
          </p>
          <Button
            size="lg"
            variant={verdict === "yes" ? "default" : "outline"}
            className="h-11 px-5"
            nativeButton={false}
            render={<a href={verdict === "yes" ? "#buy" : verdict === "maybe" ? "#borrow" : "#guide"} />}
          >
            {verdict === "yes" ? "Buy it, €168" : verdict === "maybe" ? "Borrow one" : "Read our guide to the others"}
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>

        <fieldset className="mt-10">
          <legend className="flex w-full items-baseline justify-between gap-6 pb-3 text-sm text-muted-foreground">
            Tick what is true for you
            <span className="tabular-nums">
              {pro} for, {con} against
            </span>
          </legend>
          <div className="grid gap-x-12 border-t md:grid-flow-col md:grid-cols-2 md:grid-rows-4">
            {facts.map((fact) => {
              const on = chosen.includes(fact.id)
              return (
                <label
                  key={fact.id}
                  className={cn(
                    "flex cursor-pointer items-center gap-4 border-b py-4 text-lg tracking-tight transition-colors hover:text-foreground sm:text-xl",
                    on ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  <Checkbox
                    checked={on}
                    onCheckedChange={(next) => setChosen((now) => (next ? [...now, fact.id] : now.filter((id) => id !== fact.id)))}
                  />
                  {fact.text}
                  <span className={cn("ml-auto text-sm tracking-normal whitespace-nowrap transition-opacity", !on && "opacity-0", fact.weight > 0 && "text-brand")}>
                    {fact.weight > 0 ? "for" : "against"}
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>
      </div>
    </section>
  )
}
