"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { RangeFilter } from "@/components/ui/range-filter"
import { Switch } from "@/components/ui/switch"

import { finds, FIRST_YEAR, LAST_YEAR, search, type Search } from "./data"

const STEP = 10
const places = [...new Set(finds.map((item) => item.place))].sort()
const heading = "font-mono text-[0.6875rem] tracking-widest text-muted-foreground uppercase"

export function Facets({ query, onQuery }: { query: Search; onQuery: (change: Partial<Search>) => void }) {
  const inYears = search(query, "years")
  const inPlaces = search(query, "places")
  const buckets = Array.from(
    { length: (LAST_YEAR - FIRST_YEAR) / STEP },
    (_, index) => inYears.filter((item) => Math.floor((item.year - FIRST_YEAR) / STEP) === index).length
  )
  const most = Math.max(1, ...places.map((place) => inPlaces.filter((item) => item.place === place).length))

  return (
    <div className="grid gap-7 text-sm">
      <section>
        <h2 className={heading}>Years</h2>
        <RangeFilter
          className="mt-3"
          buckets={buckets}
          min={FIRST_YEAR}
          max={LAST_YEAR}
          step={STEP}
          value={query.years}
          onValueChange={(years) => onQuery({ years })}
          formatValue={String}
          labels={["From", "To"]}
        />
      </section>

      <fieldset>
        <legend className={heading}>Place</legend>
        <ul className="mt-2">
          {places.map((place) => {
            const count = inPlaces.filter((item) => item.place === place).length
            return (
              <li key={place}>
                <label className="-mx-2 grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-2.5 gap-y-1 rounded-lg px-2 py-2 transition-colors hover:bg-muted">
                  <Checkbox
                    checked={query.places.includes(place)}
                    onCheckedChange={(checked) =>
                      onQuery({
                        places: checked
                          ? [...query.places, place]
                          : query.places.filter((other) => other !== place),
                      })
                    }
                  />
                  <span className="truncate">{place}</span>
                  <span className="text-xs text-muted-foreground tabular-nums">{count}</span>
                  <span aria-hidden className="col-span-2 col-start-2 h-1 overflow-hidden rounded-xs bg-foreground/8">
                    <span
                      style={{ width: `${(count / most) * 100}%` }}
                      className="block h-full rounded-xs bg-foreground/70 transition-[width] duration-200 motion-reduce:transition-none"
                    />
                  </span>
                </label>
              </li>
            )
          })}
        </ul>
      </fieldset>

      <label className="flex cursor-pointer items-center justify-between gap-4 border-t pt-5">
        <span>
          <span className="font-medium">Free to reuse</span>
          <span className="block text-xs text-muted-foreground">Out of copyright</span>
        </span>
        <Switch checked={query.free} onCheckedChange={(free) => onQuery({ free })} />
      </label>
    </div>
  )
}
