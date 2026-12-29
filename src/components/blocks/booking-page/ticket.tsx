import { format } from "date-fns"
import { cn } from "@/lib/utils"

import { Pattern } from "@/components/ui/pattern"

import { Bike } from "./bike"
import { clock, length, money, shop, type Booking, type Part } from "./data"

const BARS = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 1, 3, 2, 1, 4, 1, 1, 2, 3, 1, 2, 2, 1, 4, 1, 3, 1, 2, 1, 1, 3, 2]

/** A strip of bars, drawn once from the list above. Only decoration. */
function Barcode() {
  const bars = BARS.map((width, i) => ({
    width,
    x: BARS.slice(0, i).reduce((sum, bar) => sum + bar + 1.5, 0),
  }))
  const end = bars[bars.length - 1]
  return (
    <svg viewBox={`0 0 ${end.x + end.width} 20`} preserveAspectRatio="none" aria-hidden className="h-8 w-28 fill-foreground">
      {bars.map((bar) => (
        <rect key={bar.x} x={bar.x} width={bar.width} height="20" />
      ))}
    </svg>
  )
}

function Line({ term, children, empty }: { term: string; children?: React.ReactNode; empty: string }) {
  return (
    <div className="grid content-start gap-0.5">
      <dt className="font-mono text-[0.6875rem] tracking-widest text-muted-foreground uppercase">{term}</dt>
      <dd className={cn("text-[0.9375rem] font-medium text-pretty tabular-nums", !children && "font-normal text-muted-foreground")}>
        {children || empty}
      </dd>
    </div>
  )
}

/** The workshop ticket. It fills in while people choose. Near black in both themes. */
export function Ticket({
  booking,
  parts,
  code,
  className,
}: {
  booking: Booking
  parts: Part[]
  /** Set once the booking is made. */
  code?: string
  className?: string
}) {
  const { service, day, time, details } = booking
  const notch = "absolute top-1/2 size-5 -translate-y-1/2 rounded-full bg-(--page) ring-1 ring-foreground/15 ring-inset"

  return (
    <aside
      aria-label="Your booking"
      className={cn("dark overflow-hidden rounded-2xl bg-background text-foreground shadow-floating ring-1 ring-foreground/15", className)}
    >
      <div className="relative isolate border-b px-6 pt-6 pb-5">
        <Pattern variant="grid" size={20} className="-z-1 opacity-60" />
        <Bike parts={parts} className="mx-auto w-full max-w-72" />
      </div>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-5 px-6 pt-5 pb-6">
        <div className="col-span-2">
          <Line term="Job" empty="Choose what your bike needs">
            {service?.name}
          </Line>
        </div>
        <Line term="Day" empty="Not chosen yet">
          {day && time !== undefined ? format(day.date, "EEE, MMM d") : null}
        </Line>
        <Line term="Time" empty="Not chosen yet">
          {time !== undefined && service ? `${clock(time)} to ${clock(time + service.minutes)}` : null}
        </Line>
        <Line term="Name" empty="Yours">
          {details.name.trim() ? <span className="block truncate">{details.name}</span> : null}
        </Line>
        <Line term="Bench time" empty="–">
          {service ? length(service.minutes) : null}
        </Line>
      </dl>
      <div aria-hidden className="relative h-5">
        <span className={cn(notch, "-left-2.5")} />
        <span className="absolute inset-x-5 top-1/2 border-t border-dashed border-foreground/25" />
        <span className={cn(notch, "-right-2.5")} />
      </div>
      <div className="flex items-end justify-between gap-4 px-6 pt-4 pb-6">
        <div>
          <p className="text-sm text-muted-foreground">{code ? "Bring this code" : "To pay at the workshop"}</p>
          <p className="text-3xl font-semibold tracking-tight tabular-nums">
            {code ?? (service ? money(service.price) : "–")}
          </p>
        </div>
        <Barcode />
      </div>
      <p className="border-t px-6 py-3 text-xs text-muted-foreground tabular-nums">
        {shop.place}, {shop.phone}
      </p>
    </aside>
  )
}
