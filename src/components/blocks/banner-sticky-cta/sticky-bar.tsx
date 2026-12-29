"use client"

import { XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { Hold, type HoldProps } from "./hold"
import { Ground } from "./profile"
import { days, PRICE } from "./trip"

const price = `$${PRICE.toLocaleString("en-US")}`

/** Follows the reader: it says which day they are on, and keeps the one button within reach. */
export function StickyBar({
  show,
  day,
  onClose,
  ...hold
}: HoldProps & { show: boolean; day: number; onClose: () => void }) {
  return (
    <div
      role="region"
      aria-label="Book this walk"
      inert={!show}
      className={cn(
        "dark fixed inset-x-3 bottom-3 z-30 mx-auto max-w-4xl rounded-xl bg-popover text-popover-foreground shadow-overlay ring-1 ring-foreground/15 transition-[translate,opacity,visibility] duration-250 ease-out motion-reduce:transition-none sm:bottom-5",
        !show && "invisible translate-y-6 opacity-0"
      )}
    >
      <div className="flex items-center gap-4 p-2 pl-3 sm:pl-4">
        <div aria-hidden className="grid h-9 w-44 shrink-0 grid-cols-7 max-lg:hidden">
          {days.map((item, i) => (
            <Ground key={item.to} day={item} solid={i <= day} className="h-full w-full text-foreground/60" />
          ))}
        </div>
        <div className="min-w-0 flex-1 text-sm">
          <p className="truncate font-medium">
            <span className="tabular-nums">
              Day {day + 1} of {days.length}
            </span>
            <span className="font-normal text-muted-foreground max-md:hidden">
              , {days[day].from} to {days[day].to}
            </span>
          </p>
          <p className="truncate text-muted-foreground tabular-nums">
            {hold.held ? (
              <>
                {hold.start.name}
                <span className="max-sm:hidden"> is yours</span> for 48 hours
              </>
            ) : (
              <>
                {price}
                <span className="max-sm:hidden">, {hold.start.places} places left</span>
              </>
            )}
          </p>
        </div>
        <Hold {...hold} dates={false} className="sm:hidden" />
        <Hold {...hold} className="max-sm:hidden" />
        <Button variant="ghost" size="icon" aria-label="Close this bar" onClick={onClose} className="-ml-3 text-muted-foreground sm:-ml-2">
          <XIcon />
        </Button>
      </div>
    </div>
  )
}
