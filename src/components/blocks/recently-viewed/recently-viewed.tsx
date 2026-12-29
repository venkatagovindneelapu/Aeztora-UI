"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { ArrowRightIcon, XIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"
import { Button } from "@/components/ui/button"

import { viewed } from "./data"
import { Price } from "./price"

const focus = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

export function RecentlyViewed() {
  const [items, setItems] = React.useState(viewed)
  const [openId, setOpenId] = React.useState(viewed[0].id)
  const calm = useReducedMotion()
  const open = items.find(({ id }) => id === openId) ?? items[0]

  function remove(id: string) {
    const at = items.findIndex((item) => item.id === id)
    const rest = items.filter((item) => item.id !== id)
    setItems(rest)
    if (id === open?.id && rest.length) setOpenId(rest[Math.min(at, rest.length - 1)].id)
  }

  return (
    <section className="mx-auto w-full max-w-7xl bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8 lg:py-10">
      <div className="flex min-h-8 items-center justify-between gap-4">
        <h2 className="font-heading text-2xl font-semibold tracking-tight">Keep looking</h2>
        {items.length ? (
          <Button variant="ghost" onClick={() => setItems([])}>
            Clear the list
          </Button>
        ) : null}
      </div>

      {open ? (
        <>
          <ul className="relative -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pt-1 pb-3 [scrollbar-width:none] sm:mx-0 sm:px-0" aria-label="Looked at before">
            <AnimatePresence initial={false} mode="popLayout">
              {items.map((item) => {
                const chosen = item.id === open.id
                return (
                  <motion.li key={item.id} layout={!calm} exit={{ opacity: 0, scale: calm ? 1 : 0.9 }} transition={{ type: "spring", duration: 0.4, bounce: 0.1 }} className="relative w-28 shrink-0 sm:w-32">
                    <button type="button" aria-pressed={chosen} onClick={() => setOpenId(item.id)} className={cn("block w-full rounded-lg text-left", focus)}>
                      <img src={samplePhoto(item.photo)} alt={item.name} className={cn("aspect-4/3 w-full rounded-lg bg-muted object-cover transition-opacity", !chosen && "opacity-65 hover:opacity-100")} />
                      <span className="mt-1.5 block text-xs text-muted-foreground">{item.when}</span>
                    </button>
                    {chosen ? <motion.span aria-hidden layoutId={calm ? undefined : "recently-viewed-line"} transition={{ type: "spring", duration: 0.4, bounce: 0.15 }} className="absolute inset-x-0 -bottom-3 h-0.5 bg-brand" /> : null}
                    <button type="button" aria-label={`Remove ${item.name}`} onClick={() => remove(item.id)} className={cn("absolute top-1 right-1 flex size-8 items-center justify-center rounded-md bg-card text-muted-foreground opacity-100 shadow-control ring-1 ring-foreground/10 transition-opacity hover:text-foreground focus-visible:opacity-100 sm:size-6 pointer-fine:opacity-0 pointer-fine:[li:hover>&]:opacity-100", focus)}>
                      <XIcon className="size-3.5" />
                    </button>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </ul>

          <div className="grid border-t pt-5 lg:grid-cols-[19rem_1fr] lg:gap-8">
            <div className="flex flex-col gap-4 lg:border-r lg:pr-8" aria-live="polite">
              <img src={samplePhoto(open.photo)} alt="" className="aspect-3/2 w-full rounded-lg border bg-muted object-cover max-lg:hidden" />
              <div>
                <p className="text-sm text-muted-foreground">Because you looked at</p>
                <p className="mt-1 font-heading text-xl font-semibold tracking-tight text-balance">{open.name}</p>
                <p className="mt-3 flex items-baseline gap-2">
                  <Price value={open.price} className={cn("text-3xl", open.was && "text-brand")} />
                  {open.was ? <s className="text-sm text-muted-foreground tabular-nums">£{open.was}</s> : null}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{open.note}</p>
              </div>
              <Button variant="outline" className="w-fit" nativeButton={false} render={<a href="#product" />}>
                Back to this one
                <ArrowRightIcon />
              </Button>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4 lg:mt-0">
              {open.next.map((product, at) => (
                <motion.li key={`${open.id}-${product.name}`} initial={calm ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", duration: 0.45, bounce: 0.1, delay: at * 0.05 }}>
                  <a href="#product" className={cn("group block rounded-lg", focus)}>
                    <span className="block overflow-hidden rounded-lg border bg-muted">
                      <img src={samplePhoto(product.photo)} alt="" className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-104 motion-reduce:transition-none sm:aspect-4/5" />
                    </span>
                    <span className="mt-2 block text-xs text-muted-foreground">{product.why}</span>
                    <span className="mt-0.5 block text-sm leading-snug font-medium group-hover:underline group-hover:underline-offset-4">{product.name}</span>
                    <span className="mt-1.5 flex items-baseline gap-2">
                      <Price value={product.price} className={cn("text-lg", product.was && "text-brand")} />
                      {product.was ? <s className="text-xs text-muted-foreground tabular-nums">£{product.was}</s> : null}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <div role="status" className="mt-4 flex flex-col items-center gap-3 rounded-xl border border-dashed p-10 text-center text-sm">
          <p className="text-muted-foreground">Nothing here. Products you look at will wait for you in this place.</p>
          <Button variant="outline" onClick={() => setItems(viewed)}>
            Bring the list back
          </Button>
        </div>
      )}
    </section>
  )
}
