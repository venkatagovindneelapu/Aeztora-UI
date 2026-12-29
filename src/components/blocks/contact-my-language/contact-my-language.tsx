"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { MailIcon, PhoneIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto } from "@/lib/sample-photos"

import { languages } from "./data"

const action =
  "inline-flex h-12 items-center gap-2 border px-5 text-base font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-brand-foreground/60"

/** Greetings as large as the page allows. The one you press opens the card of the person who speaks it. */
export function ContactMyLanguage() {
  const [id, setId] = React.useState("tr")
  const calm = useReducedMotion()
  const picked = languages.find((entry) => entry.id === id) ?? languages[0]

  return (
    <section aria-labelledby="contact-language-title" className="w-full bg-brand px-4 py-14 text-brand-foreground sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 id="contact-language-title" className="text-base font-medium">
          Weir Street Tenants speaks your language. Say hello first.
        </h2>

        <ul className="mt-6 flex flex-wrap gap-x-[0.32em] text-[2.9rem] leading-[1.08] font-semibold tracking-[-0.045em] sm:text-7xl lg:text-[7.4rem]">
          {languages.map((entry) => {
            const on = entry.id === id
            return (
              <li key={entry.id}>
                <button
                  type="button"
                  lang={entry.lang}
                  aria-pressed={on}
                  onClick={() => setId(entry.id)}
                  className={cn(
                    "relative pb-[0.06em] font-heading outline-none transition-opacity duration-200 focus-visible:ring-4 focus-visible:ring-brand-foreground",
                    on ? "opacity-100" : "opacity-65 hover:opacity-100"
                  )}
                >
                  {entry.hello}
                  <span className="sr-only">, {entry.name}</span>
                  {on ? (
                    <motion.span
                      aria-hidden
                      layoutId={calm ? undefined : "contact-language-line"}
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[0.07em] bg-brand-foreground"
                    />
                  ) : null}
                </button>
              </li>
            )
          })}
        </ul>

        <div aria-live="polite" className="mt-12 min-h-60 sm:mt-16">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={picked.id}
              lang={picked.lang}
              dir={picked.rtl ? "rtl" : "ltr"}
              initial={{ opacity: 0, y: calm ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={{ duration: calm ? 0 : 0.3, ease: "easeOut" }}
              className="grid gap-x-10 gap-y-6 border-t border-brand-foreground/40 pt-6 lg:grid-cols-[12rem_minmax(0,1fr)_17rem]"
            >
              <div className="flex gap-4 lg:block">
                {/* Sample photo. Put your own in its place. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={facePhoto(picked.who)} alt="" className="size-20 object-cover lg:size-48" />
                <p dir="ltr" lang="en" className="self-end text-base font-semibold lg:mt-3">
                  {picked.who}
                </p>
              </div>
              <p className="max-w-2xl text-2xl leading-tight font-medium tracking-tight text-pretty sm:text-4xl">{picked.line}</p>
              <div className="flex flex-col gap-2">
                <a
                  href={`tel:${picked.phone.replaceAll(" ", "")}`}
                  className={cn(action, "border-transparent bg-brand-foreground text-brand hover:bg-brand-foreground/90")}
                >
                  <PhoneIcon aria-hidden className="size-4" />
                  {picked.labels.call}
                </a>
                <a href={`mailto:${picked.id}@weirstreet.example`} className={cn(action, "border-brand-foreground/50 hover:bg-brand-foreground/10")}>
                  <MailIcon aria-hidden className="size-4" />
                  {picked.labels.write}
                </a>
                <p className="mt-3 text-sm font-semibold">{picked.labels.days}</p>
                <p className="text-sm">{picked.days}</p>
                <p className="text-sm">
                  <span dir="ltr" className="tabular-nums">
                    {picked.phone}
                  </span>
                </p>
                <p className="text-sm">{picked.labels.note}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
