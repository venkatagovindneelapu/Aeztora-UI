"use client"

import * as React from "react"
import { TriangleAlertIcon } from "lucide-react"
import { motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import type { Ticket } from "./data"

type TicketCardProps = { ticket: Ticket; only: string; out: string[]; onSend: () => void }

/** One order on paper. Its torn edge and its clock tell how long it has been hanging there. */
export function TicketCard({ ticket, only, out, onSend }: TicketCardProps) {
  const calm = useReducedMotion()
  const [done, setDone] = React.useState<number[]>([])
  const late = ticket.minutes >= 15
  const soon = !late && ticket.minutes >= 10
  const ready = done.length === ticket.lines.length

  return (
    <motion.li
      layout={!calm}
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={calm ? { opacity: 0 } : { opacity: 0, y: -60, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 380, damping: 34 }}
      className="flex flex-col self-start bg-card text-sm shadow-raised ring-1 ring-foreground/10"
    >
      <span aria-hidden className={cn("h-1.5", late ? "bg-destructive" : soon ? "bg-warning" : "bg-foreground/20")} />
      <div className="flex items-start justify-between gap-3 border-b border-dashed px-3 py-2.5">
        <div className="leading-tight">
          <h3 className="text-lg leading-6 font-semibold tracking-tight">{ticket.table}</h3>
          <p className="text-muted-foreground tabular-nums">No. {ticket.id}, {ticket.people} {ticket.people === 1 ? "person" : "people"}</p>
        </div>
        <p className={cn("text-right font-heading text-2xl leading-6 font-semibold tracking-tight tabular-nums", late ? "text-destructive" : soon ? "text-warning" : "")}>
          {ticket.minutes}
          <span className="block font-sans text-xs leading-4 font-normal tracking-normal">{late ? "min, late" : "min"}</span>
        </p>
      </div>
      {ticket.allergy ? (
        <p className="flex items-center gap-2 bg-warning/15 px-3 py-2 font-medium">
          <TriangleAlertIcon aria-hidden className="size-4 text-warning" />
          {ticket.allergy}
        </p>
      ) : null}
      <ul className="py-1">
        {ticket.lines.map((line, index) => {
          const ticked = done.includes(index)
          return (
            <li key={index} className={cn(only !== "All" && only !== line.station && "opacity-30")}>
              <button
                type="button"
                role="checkbox"
                aria-checked={ticked}
                onClick={() => setDone(ticked ? done.filter((item) => item !== index) : [...done, index])}
                className="flex min-h-10 w-full items-baseline gap-2.5 px-3 py-1.5 text-left outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
              >
                <span className="w-4 font-semibold tabular-nums">{line.count}</span>
                <span className={cn("min-w-0 flex-1", ticked && "text-muted-foreground line-through")}>
                  <span className="font-medium">{line.dish}</span>
                  {line.note ? <span className="block text-warning">{line.note}</span> : null}
                  {out.includes(line.dish) ? <span className="block text-destructive">Sold out, tell the table</span> : null}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <div className="p-2 pt-1">
        <Button size="lg" variant={ready ? "default" : "outline"} className="w-full" onClick={onSend}>
          {ready ? "Send it out" : `${done.length} of ${ticket.lines.length} ready`}
        </Button>
      </div>
    </motion.li>
  )
}
