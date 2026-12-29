"use client"

import * as React from "react"
import { motion } from "motion/react"
import { ChevronRightIcon, RotateCwIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

import { keys, kilos, LATE, money, sums, type Key, type Lot } from "./data"

const shades: Record<string, string> = { Now: "bg-foreground", "This winter": "bg-foreground/45", "Next year": "border border-foreground/35" }

/** One small square for each wheel. The darker, the sooner it can be sold. */
export function Wheels({ lot, calm }: { lot: Lot; calm: boolean }) {
  return (
    <motion.span layoutId={calm ? undefined : `wheels-${lot.id}`} transition={{ type: "spring", stiffness: 190, damping: 26 }} className={cn("inline-flex max-w-full flex-wrap gap-0.5", lot.turned >= LATE && "outline-2 outline-offset-2 outline-warning")}>
      {Array.from({ length: lot.wheels }, (_, wheel) => (
        <span key={wheel} className={cn("size-2.5", shades[lot.ready])} />
      ))}
    </motion.span>
  )
}

type Props = { name: string; lots: Lot[]; hidden: Key[]; open: boolean; calm: boolean; onOpen: () => void; onTurn: (id: string) => void }

export function GroupRow({ name, lots, hidden, open, calm, onOpen, onTurn }: Props) {
  const panel = React.useId()
  const total = sums(lots)
  const shown = (Object.keys(keys) as Key[]).filter((key) => !hidden.includes(key))
  return (
    <div className="border-t">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panel}
        onClick={onOpen}
        className="grid w-full grid-cols-[1rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 px-3 py-3 text-left text-sm outline-none hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset lg:grid-cols-[1rem_10rem_minmax(0,1fr)_5rem_5rem_6rem]"
      >
        <ChevronRightIcon className={cn("size-4 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none", open && "rotate-90")} />
        <span className="font-medium">{name}</span>
        <span className="col-span-2 col-start-2 row-start-2 flex flex-wrap gap-x-3 gap-y-2 lg:col-span-1 lg:col-start-auto lg:row-start-auto">
          {lots.map((lot) => (
            <Wheels key={lot.id} lot={lot} calm={calm} />
          ))}
        </span>
        <span className="hidden text-right text-muted-foreground tabular-nums lg:block">{total.wheels}</span>
        <span className="hidden text-right text-muted-foreground tabular-nums lg:block">{kilos(total.kilos)}</span>
        <span className="col-start-3 row-start-1 text-right tabular-nums lg:col-start-auto lg:row-start-auto">{money(total.value)}</span>
      </button>
      {open ? (
        <motion.ul id={panel} initial={calm ? false : { opacity: 0.3, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="pb-2">
          {lots.map((lot) => (
            <li key={lot.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 px-3 py-1.5 pl-10 text-sm hover:bg-muted/40 lg:grid-cols-[10rem_minmax(0,1fr)_9rem_5rem_6rem]">
              <span className="font-mono text-xs">
                {lot.id}
                <span className="ml-3 text-muted-foreground">{lot.made}</span>
              </span>
              <span className="row-start-2 truncate text-muted-foreground lg:row-start-auto">{shown.map((key) => (key === "ready" ? `ready ${lot.ready.toLowerCase()}` : lot[key])).join(", ")}</span>
              <span className="row-span-2 flex justify-end lg:row-span-1">
                <Button variant={lot.turned >= LATE ? "outline" : "ghost"} disabled={lot.turned === 0} onClick={() => onTurn(lot.id)} aria-label={`Turn ${lot.id}, last turned ${lot.turned} days ago`} className={cn("tabular-nums", lot.turned >= LATE && "text-warning")}>
                  {lot.turned === 0 ? "Turned today" : `${lot.turned} ${lot.turned === 1 ? "day" : "days"} ago`}
                  {lot.turned === 0 ? null : <RotateCwIcon data-icon="inline-end" />}
                </Button>
              </span>
              <span className="hidden text-right text-muted-foreground tabular-nums lg:block">{kilos(lot.wheels * lot.kilos)}</span>
              <span className="hidden text-right text-muted-foreground tabular-nums lg:block">{money(lot.wheels * lot.kilos * lot.price)}</span>
            </li>
          ))}
        </motion.ul>
      ) : null}
    </div>
  )
}
