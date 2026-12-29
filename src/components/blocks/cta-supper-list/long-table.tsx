import { cn } from "@/lib/utils"

import { SEATS, TABLES } from "./list"

/** Seven tables from above. A plate is full as soon as somebody has paid for it. */
export function LongTable({ others, mine }: { others: number; mine: number }) {
  return (
    <div role="img" aria-label={`${others + mine} of ${TABLES * SEATS} plates are paid for`} className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 lg:grid-cols-7 lg:gap-x-3">
      {Array.from({ length: TABLES }, (_, table) => (
        <svg key={table} viewBox="0 0 120 92" className="block w-full">
          <rect x="1" y="16" width="118" height="60" className="fill-muted stroke-foreground/15 dark:fill-card" />
          {Array.from({ length: SEATS }, (_, seat) => {
            const number = table * SEATS + seat
            const x = 10 + (seat % 6) * 20
            const low = seat >= 6
            const full = number < others + mine
            const own = full && number >= others
            // Plates that are yours light up one after the other.
            const delay = own ? `${(number - others) * 22}ms` : "0ms"
            return (
              <g key={seat}>
                <rect x={x - 5} y={low ? 82 : 4} width="10" height="6" className="fill-foreground/25" />
                <circle cx={x} cy={low ? 64 : 28} r="7.6" strokeWidth="1" className="fill-background stroke-foreground/35" />
                <circle
                  cx={x}
                  cy={low ? 64 : 28}
                  r="5.6"
                  style={{ transitionDelay: delay, transformBox: "fill-box" }}
                  className={cn(
                    "origin-center transition-[scale,opacity] duration-300 motion-reduce:transition-none",
                    own ? "fill-warning" : "fill-foreground/60",
                    full ? "scale-100 opacity-100" : "scale-0 opacity-0"
                  )}
                />
              </g>
            )
          })}
        </svg>
      ))}
    </div>
  )
}
