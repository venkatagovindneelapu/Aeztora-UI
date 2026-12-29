"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { CheckIcon, FootprintsIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { clock, FROM, stateAt, TO, type Shop } from "./data"

const share = (minute: number) => `${((minute - FROM) / (TO - FROM)) * 100}%`

/** A shop as its name in large letters over its own day. The name is lit while the shop is open. */
export function ShopRow({ shop, day, minute, item, open, onOpen }: { shop: Shop; day: number; minute: number; item: { id: string; name: string }; open: boolean; onOpen: () => void }) {
  const calm = useReducedMotion()
  const [kept, setKept] = React.useState<string | null>(null)
  const state = stateAt(shop, day, minute)
  const stock = shop.stock[item.id]
  const lit = state.open && stock > 0

  return (
    <li className="border-t">
      <button type="button" aria-expanded={open} onClick={onOpen} className="block w-full px-2 pt-4 pb-5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:pt-5">
        <span className="flex flex-wrap items-end justify-between gap-x-8 gap-y-1">
          <span className={cn("font-heading text-4xl leading-none font-semibold tracking-tight transition-colors duration-200 sm:text-6xl lg:text-7xl", lit ? "text-foreground" : "text-muted-foreground/65")}>{shop.name}</span>
          <span className="flex gap-x-5 text-sm sm:flex-col sm:items-end">
            <span className={cn("font-medium", state.open ? (state.soon ? "text-warning" : "text-success") : "text-muted-foreground")}>{state.text}</span>
            <span className="text-muted-foreground">
              {shop.walk} min on foot, {stock ? `${stock} in stock` : "none in stock"}
            </span>
          </span>
        </span>
        <span aria-hidden className="relative mt-4 block h-2 bg-foreground/6">
          {shop.hours[day].map(([from, to]) => (
            <span key={from} className={cn("absolute inset-y-0 transition-colors duration-200", lit ? "bg-foreground" : "bg-foreground/25")} style={{ left: share(from), right: `calc(100% - ${share(to)})` }} />
          ))}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={calm ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 mb-5 grid overflow-hidden rounded-xl border bg-card shadow-raised sm:grid-cols-[16rem_1fr]"
          >
            <img src={samplePhoto(shop.photo)} alt={shop.alt} className="h-40 w-full object-cover sm:h-full" />
            <div className="flex flex-wrap items-center justify-between gap-5 p-5">
              <div>
                <p className="font-medium">{shop.street}</p>
                <p className="mt-1 text-sm text-muted-foreground tabular-nums">
                  {shop.hours[day].length ? shop.hours[day].map(([from, to]) => `${clock(from)} to ${clock(to)}`).join(", ") : "Closed all day"}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" nativeButton={false} render={<a href={`#${shop.id}`} />}>
                  <FootprintsIcon />
                  Show me the way
                </Button>
                <Button disabled={!stock} onClick={() => setKept(kept === item.id ? null : item.id)} aria-pressed={kept === item.id}>
                  {kept === item.id ? <CheckIcon /> : null}
                  {!stock ? "None here" : kept === item.id ? "Kept until closing time" : `Keep one ${item.name.toLowerCase()}`}
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  )
}
