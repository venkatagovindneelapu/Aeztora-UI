"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRightIcon, CheckIcon, StoreIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"

import { brand, buyers, toAddress, trades } from "./data"
import { ChoiceGap, TextGap } from "./gaps"

const empty = { name: "", town: "", email: "" }
type Text = typeof empty

export function SignUpSentence() {
  const calm = useReducedMotion()
  const form = React.useRef<HTMLFormElement>(null)
  const [text, setText] = React.useState(empty)
  const [trade, setTrade] = React.useState(trades[0].value)
  const [buyer, setBuyer] = React.useState(buyers[0])
  const [asked, setAsked] = React.useState(false)
  const [open, setOpen] = React.useState(false)

  const chosen = trades.find((one) => one.value === trade) ?? trades[0]
  const wrong: Record<keyof Text, boolean> = {
    name: !text.name.trim(),
    town: !text.town.trim(),
    email: !/^\S+@\S+\.\S+$/.test(text.email),
  }
  const missing = (Object.keys(wrong) as (keyof Text)[]).filter((key) => wrong[key])
  const change = (key: keyof Text) => (value: string) => setText((now) => ({ ...now, [key]: value }))
  const address = toAddress(text.name, chosen.goods)

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    setAsked(true)
    if (missing.length) return form.current?.querySelector<HTMLInputElement>(`input[name=${missing[0]}]`)?.focus()
    setOpen(true)
  }

  return (
    <section className="grid min-h-svh w-full bg-background text-foreground lg:grid-cols-[minmax(0,1fr)_24rem] xl:grid-cols-[minmax(0,1fr)_30rem]">
      <div className="flex min-w-0 flex-col px-4 py-6 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-2 font-medium">
            <StoreIcon className="size-5" />
            {brand}
          </span>
          <a href="#sign-in" className="rounded-sm text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
            I have a stall already
          </a>
        </header>

        <form ref={form} onSubmit={submit} noValidate className="my-auto py-12">
          {open ? (
            <motion.div initial={calm ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
              <h1 role="status" className="max-w-3xl font-heading text-3xl leading-[1.3] font-medium tracking-tight text-balance sm:text-5xl sm:leading-[1.25]">
                Nice to meet you, <span className="text-brand">{text.name.trim()}</span>. Your stall in {text.town.trim()} is open. Put your first {chosen.goods} on the table.
              </h1>
              <div className="mt-10 flex flex-wrap gap-2">
                <Button size="lg" className="h-11 px-4" render={<a href="#first-product" />} nativeButton={false}>
                  Add a first product
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
                <Button type="button" size="lg" variant="outline" className="h-11 px-4" onClick={() => setOpen(false)}>
                  Change the sentence
                </Button>
              </div>
            </motion.div>
          ) : (
            <>
              <h1 className="text-sm font-medium text-muted-foreground">Open a stall by finishing this sentence</h1>
              <p className="mt-6 max-w-3xl font-heading text-3xl leading-[1.6] font-medium tracking-tight sm:text-5xl sm:leading-[1.5]">
                Hello, I am <TextGap label="Your first name" name="name" autoComplete="given-name" hint="first name" value={text.name} wrong={asked && wrong.name} onChange={change("name")} />. I{" "}
                <ChoiceGap label="What you make" value={trade} options={trades.map((one) => one.value)} onChange={setTrade} /> in{" "}
                <TextGap label="Your town" name="town" autoComplete="address-level2" hint="your town" value={text.town} wrong={asked && wrong.town} onChange={change("town")} /> and sell it to{" "}
                <ChoiceGap label="Who you sell to" value={buyer} options={buyers} onChange={setBuyer} />. Write to me at{" "}
                <TextGap label="Your email" name="email" type="email" autoComplete="email" inputMode="email" hint="name@post.example" value={text.email} wrong={asked && wrong.email} onChange={change("email")} />.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Button type="submit" size="lg" className="h-11 px-4">
                  Open my stall
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
                <p aria-live="polite" className={asked && missing.length ? "text-sm text-destructive" : "flex items-center gap-1.5 text-sm text-muted-foreground"}>
                  {missing.length === 0 ? (
                    <><CheckIcon className="size-4 text-success" /> The sentence is complete</>
                  ) : asked && missing.length === 1 && missing[0] === "email" && text.email ? (
                    "The email needs an @ and an ending"
                  ) : (
                    `${missing.length} ${missing.length === 1 ? "gap" : "gaps"} to fill`
                  )}
                </p>
              </div>
            </>
          )}
        </form>

        <p className="text-sm text-pretty text-muted-foreground">Free until you sell something. Then 4% of each sale, and nothing else.</p>
      </div>

      <figure className="relative min-h-72 overflow-hidden bg-muted max-lg:order-first max-lg:h-72">
        <AnimatePresence initial={false}>
          <motion.img
            key={chosen.photo}
            src={chosen.photo}
            alt={chosen.alt}
            initial={calm ? false : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
            className="absolute inset-0 size-full object-cover"
          />
        </AnimatePresence>
        <figcaption className="absolute inset-x-4 bottom-4 border bg-background p-4 shadow-floating">
          <span className="text-sm text-muted-foreground">{open ? "Open now at" : "Your stall will stand at"}</span>
          <span className="mt-0.5 block font-heading text-lg font-medium break-words">{address}</span>
        </figcaption>
      </figure>
    </section>
  )
}
