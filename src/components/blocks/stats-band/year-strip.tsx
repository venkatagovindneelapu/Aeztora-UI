import { cn } from "@/lib/utils"

import type { Report } from "./data"

const months = ["Jan", "Apr", "Jul", "Oct"]

/** One tick a week. A week with an outage stands up, as tall as it was long. */
export function YearStrip({ report }: { report: Report }) {
  const longest = Math.max(...report.outages.map((outage) => outage.minutes))

  return (
    <figure className="mt-10 lg:mt-auto lg:pt-10">
      <div
        role="img"
        aria-label={`Outages by week: ${report.outages
          .map((outage) => `week ${outage.week}, ${outage.minutes} minutes`)
          .join("; ")}`}
        className="flex h-20 items-end gap-0.5 sm:gap-1"
      >
        {Array.from({ length: 52 }, (_, i) => {
          const outage = report.outages.find((item) => item.week === i + 1)
          return (
            <span key={i} className="relative flex h-full flex-1 items-end">
              <span
                style={{
                  height: outage
                    ? `${10 + (outage.minutes / longest) * 62}%`
                    : "6px",
                }}
                className={cn(
                  "w-full rounded-xs transition-[height] duration-250 motion-reduce:transition-none",
                  outage ? "bg-foreground" : "bg-foreground/15"
                )}
              />
              {outage ? (
                <span
                  style={{ bottom: `${12 + (outage.minutes / longest) * 62}%` }}
                  className="absolute left-1/2 -translate-x-1/2 text-xs whitespace-nowrap text-muted-foreground tabular-nums"
                >
                  {outage.minutes}
                </span>
              ) : null}
            </span>
          )
        })}
      </div>
      <figcaption className="mt-2 grid grid-cols-4 text-xs text-muted-foreground">
        {months.map((month) => (
          <span key={month} className="border-l pl-1.5">
            {month}
          </span>
        ))}
        <span className="col-span-4 mt-2">
          Minutes offline, week by week, for the villages that lost it
        </span>
      </figcaption>
    </figure>
  )
}
