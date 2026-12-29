"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { GlassPanel } from "@/components/ui/glass-panel"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { photoAnswers } from "./data"

/** Questions in large type on a sheet of glass. The photo behind them is the answer. */
export function FaqPhotoAnswers() {
  const [at, setAt] = React.useState(0)
  const calm = useReducedMotion()
  const shown = photoAnswers[at]

  return (
    <section aria-labelledby="photo-answers-title" className="w-full bg-background text-foreground">
      <div className="relative isolate flex flex-col overflow-hidden lg:h-[46rem]">
        <div className="relative h-[23rem] w-full overflow-hidden bg-muted sm:h-[30rem] lg:absolute lg:inset-0 lg:-z-1 lg:h-full">
          {photoAnswers.map((item, index) => (
            <img
              key={item.photo}
              src={item.photo}
              alt={index === at ? item.alt : ""}
              aria-hidden={index !== at}
              className={cn(
                "absolute inset-0 size-full object-cover transition-[opacity,scale] duration-700 ease-out motion-reduce:transition-none",
                index === at ? "scale-100 opacity-100" : "scale-107 opacity-0"
              )}
            />
          ))}
        </div>

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col-reverse justify-end gap-3 px-4 pb-4 sm:px-6 sm:pb-6 lg:grid lg:grid-cols-[27rem_minmax(0,1fr)] lg:justify-normal lg:gap-8 lg:p-8">
          <GlassPanel clarity="solid" light="top" className="flex flex-col p-5 sm:p-7">
            <h2 id="photo-answers-title" className="text-sm font-medium text-muted-foreground">
              Six questions about the hut on Skerry
            </h2>
            <ul className="mt-5 flex flex-1 flex-col justify-between gap-1 lg:mt-8">
              {photoAnswers.map((item, index) => (
                <li key={item.question}>
                  <button
                    type="button"
                    aria-pressed={index === at}
                    onClick={() => setAt(index)}
                    onFocus={() => setAt(index)}
                    onPointerEnter={(event) => event.pointerType === "mouse" && setAt(index)}
                    className={cn(
                      "relative flex min-h-11 w-full cursor-pointer items-center text-left font-heading text-2xl/[1.1] font-semibold tracking-[-0.03em] outline-none transition-colors duration-200 focus-visible:ring-3 focus-visible:ring-ring/60 sm:text-4xl/[1.1]",
                      index === at ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {index === at && (
                      <motion.span
                        aria-hidden
                        layoutId={calm ? undefined : "photo-answers-mark"}
                        transition={{ type: "spring", stiffness: 420, damping: 38 }}
                        className="absolute inset-y-1.5 -left-5 w-1 bg-foreground sm:-left-7"
                      />
                    )}
                    {item.question}
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-foreground/15 pt-4 text-sm text-muted-foreground lg:mt-10">
              Anything else, ask Orla.{" "}
              <a href="tel:+441632960177" className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
                01632 960177
              </a>
            </p>
          </GlassPanel>

          <div aria-live="polite" className="relative z-1 -mt-28 sm:-mt-32 lg:mt-0 lg:self-end lg:justify-self-end">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={shown.question}
                initial={{ opacity: 0, y: calm ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: calm ? 0 : -8 }}
                transition={{ duration: calm ? 0 : 0.18, ease: "easeOut" }}
              >
                <GlassPanel clarity="solid" className="grid gap-x-6 gap-y-3 p-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-5 lg:max-w-2xl">
                  <p className="flex items-baseline gap-2 sm:block sm:w-28 sm:border-r sm:border-foreground/15">
                    <span className="font-heading text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">{shown.fact}</span>
                    <span className="block text-sm text-muted-foreground">{shown.factLabel}</span>
                  </p>
                  <p className="min-h-18 text-[0.9375rem]/6 text-pretty lg:text-lg/7">{shown.answer}</p>
                </GlassPanel>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
