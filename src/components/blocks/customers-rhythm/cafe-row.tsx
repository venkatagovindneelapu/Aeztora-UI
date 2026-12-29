"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronDownIcon, PhoneIcon } from "lucide-react"

import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

import { dateOf, lastOf, lateBy, money, nextDay, perMonth, usualGap, type Cafe } from "./data"
import { Lifeline } from "./lifeline"

export type Answer = "ordered" | "later" | "stopped"
const answers: { id: Answer; name: string }[] = [
  { id: "ordered", name: "Ordered on the phone" },
  { id: "later", name: "Will order later" },
  { id: "stopped", name: "Buys elsewhere now" },
]

type Props = { cafe: Cafe; open: boolean; calm: boolean; onOpen: () => void; onAnswer: (answer: Answer) => void }

export function CafeRow({ cafe, open, calm, onOpen, onAnswer }: Props) {
  const panel = React.useId()
  const gap = usualGap(cafe)
  const late = lateBy(cafe)
  const last = lastOf(cafe)
  const most = Math.max(...cafe.orders.map((order) => order.kilos))
  const facts = [
    ["Usual gap", `${gap} days`],
    ["Last order", `${dateOf(last.day, "long")}, ${last.kilos} kg`],
    ["Expected", dateOf(nextDay(cafe), "long")],
    ["Brings in", `${money(perMonth(cafe))} a month`],
  ]

  return (
    <motion.li layout={calm ? false : "position"} transition={{ type: "spring", stiffness: 380, damping: 36 }} className={cn("border-b", open && "bg-muted/40")}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panel}
        onClick={onOpen}
        className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 px-3 py-2 text-left outline-none hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset lg:grid-cols-[14rem_minmax(0,1fr)_8.5rem_1rem]"
      >
        <span className="flex min-w-0 items-center gap-3">
          <Avatar>
            <AvatarImage src={facePhoto(cafe.person)} alt="" />
            <AvatarFallback>{cafe.person.slice(0, 1)}</AvatarFallback>
          </Avatar>
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium">{cafe.name}</span>
            <span className="block truncate text-xs text-muted-foreground">{cafe.person}</span>
          </span>
        </span>
        <span className="col-span-2 row-start-2 lg:col-span-1 lg:row-start-auto">
          <Lifeline cafe={cafe} calm={calm} />
        </span>
        <span className="col-start-2 row-start-1 text-right lg:col-start-auto lg:row-start-auto">
          <span className={cn("block text-sm tabular-nums", late ? "font-medium text-warning" : "text-foreground")}>{late ? `${late} days late` : nextDay(cafe) <= 0 ? "Due now" : nextDay(cafe) === 1 ? "Due tomorrow" : `Due in ${nextDay(cafe)} days`}</span>
          <span className="block text-xs text-muted-foreground tabular-nums">{money(perMonth(cafe))} a month</span>
        </span>
        <ChevronDownIcon className={cn("hidden size-4 text-muted-foreground transition-transform duration-200 lg:block motion-reduce:transition-none", open && "rotate-180")} />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panel}
            initial={calm ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: calm ? 0 : 0.1 } }}
            transition={{ duration: 0.22 }}
            className="grid gap-6 px-3 pt-3 pb-5 sm:grid-cols-2 lg:grid-cols-[14rem_minmax(0,1fr)_minmax(0,15rem)]"
          >
            <dl className="grid content-start gap-1.5 text-sm">
              {facts.map(([name, value]) => (
                <div key={name} className="flex justify-between gap-3">
                  <dt className="text-muted-foreground">{name}</dt>
                  <dd className="text-right tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <figure>
              <figcaption className="text-xs text-muted-foreground">Kilos per order</figcaption>
              <div className="mt-2 flex h-20 items-end gap-1">
                {cafe.orders.map((order) => (
                  <span key={order.day} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-1 text-center text-[0.6875rem] text-muted-foreground tabular-nums">
                    {order.kilos}
                    <span className="mx-auto w-full max-w-5 bg-foreground/30" style={{ height: `${(order.kilos / most) * 70}%` }} />
                  </span>
                ))}
              </div>
            </figure>
            <div className="sm:col-span-2 lg:col-span-1">
              <p className="flex items-center gap-2 text-sm font-medium">
                <PhoneIcon className="size-4 text-muted-foreground" />
                {cafe.phone}
              </p>
              {cafe.note ? <p className="mt-1 text-sm text-muted-foreground">{cafe.note}</p> : null}
              <p className="mt-3 text-xs text-muted-foreground">What did they say?</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {answers.map((answer) => (
                  <Button key={answer.id} variant="outline" onClick={() => onAnswer(answer.id)}>
                    {answer.name}
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.li>
  )
}
