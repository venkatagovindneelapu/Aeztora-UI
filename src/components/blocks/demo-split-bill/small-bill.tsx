"use client"

import { AnimatePresence, motion } from "motion/react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { NumberTicker } from "@/components/ui/number-ticker"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"
import { euros, lines, shareOf, torn } from "./data"

/** What one person pays. Press it to choose that person, then press the lines on the long bill. */
export function SmallBill({ name, had, owes, active, onPick, className }: { name: string; had: Record<string, string[]>; owes: number; active: boolean; onPick: () => void; className?: string }) {
  const calm = useReducedMotion()
  const mine = lines.filter((line) => had[line.id].includes(name))

  return (
    <button type="button" aria-pressed={active} onClick={onPick} className={cn("group block w-full text-left outline-none", className)}>
      <span className={cn("flex items-center gap-2.5 border-b-2 pb-2.5 transition-colors", active ? "border-brand" : "border-border group-hover:border-foreground/40")}>
        <Avatar size="lg" className={cn("transition-shadow group-focus-visible:ring-3 group-focus-visible:ring-ring/50", active && "ring-2 ring-brand ring-offset-2 ring-offset-background")}>
          <AvatarImage src={facePhoto(name)} alt="" />
          <AvatarFallback>{name[0]}</AvatarFallback>
        </Avatar>
        <span className="min-w-0 flex-1">
          <span className="block font-medium">{name}</span>
          <span className={cn("block truncate text-xs", active ? "text-brand" : "text-muted-foreground")}>{active ? "Choosing now" : "Press to choose"}</span>
        </span>
      </span>
      <span className="mx-1 block drop-shadow-sm sm:mx-2">
        <span className="block bg-muted px-3 pt-4 pb-5 text-foreground sm:px-4 dark:bg-accent" style={{ clipPath: torn }}>
          <AnimatePresence initial={false} mode="popLayout">
            {mine.map((line) => (
              <motion.span
                key={line.id}
                layout={calm ? false : "position"}
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                className="flex justify-between gap-2 py-0.5 text-xs leading-5"
              >
                <span className="truncate">
                  {line.name}
                  {had[line.id].length > 1 ? <span className="text-muted-foreground"> 1/{had[line.id].length}</span> : null}
                </span>
                <span className="font-mono tabular-nums">{euros(shareOf(line.cents, had[line.id], name))}</span>
              </motion.span>
            ))}
          </AnimatePresence>
          {mine.length ? null : <span className="block py-0.5 text-xs leading-5 text-muted-foreground">Nothing yet</span>}
          <span className="mt-2 flex items-baseline justify-between border-t border-dashed border-foreground/30 pt-2">
            <span className="text-xs text-muted-foreground">With tip</span>
            <NumberTicker value={owes / 100} format={{ style: "currency", currency: "EUR" }} className="font-heading text-xl font-semibold tracking-tight sm:text-2xl" />
          </span>
        </span>
      </span>
    </button>
  )
}
