"use client"

import * as React from "react"
import { MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Slider } from "@/components/ui/slider"

import { clock, count, degrees, floors, hours, read, tint, trouble, troubleWords } from "./data"
import { FloorDay } from "./floor-day"
import { Tower } from "./tower"

const normal = Object.fromEntries(floors.map((floor) => [floor.id, floor.set]))
const used = (sets: Record<string, number>) => floors.reduce((sum, floor) => sum + hours.reduce((all, hour) => all + read(floor, sets[floor.id], hour).power, 0), 0)

export function DashboardBuildingClimate() {
  const [hour, setHour] = React.useState(14)
  const [picked, setPicked] = React.useState("6")
  const [sets, setSets] = React.useState(normal)

  const floor = floors.find((item) => item.id === picked) ?? floors[0]
  const now = floors.map((item) => ({ floor: item, reading: read(item, sets[item.id], hour) }))
  const bad = now.filter((item) => trouble(item.reading))
  const people = now.reduce((sum, item) => sum + item.reading.people, 0)
  const upset = bad.reduce((sum, item) => sum + item.reading.people, 0)
  const own = now.find((item) => item.floor.id === floor.id)?.reading ?? now[0].reading
  const issue = trouble(own)
  const power = used(sets)
  const change = Math.round(power - used(normal))
  const move = (by: number) => setSets({ ...sets, [floor.id]: Math.max(17, Math.min(25, sets[floor.id] + by)) })

  return (
    <section aria-labelledby="building-title" className="mx-auto w-full max-w-360 px-4 py-6 sm:px-6 lg:py-10">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="min-w-0">
          <h1 id="building-title" className="text-sm text-muted-foreground">Cable House, eight floors</h1>
          <p aria-live="polite" className="mt-1 font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
            {bad.length === 0 ? (people ? "Everyone is comfortable" : "The building is asleep") : <><NumberTicker value={upset} /> of <NumberTicker value={people} /> people are not comfortable</>}
          </p>
          <Tower hour={hour} sets={sets} picked={picked} onPick={setPicked} />
          <div className="mt-6 flex items-center gap-5">
            <span className="w-14 shrink-0 font-heading text-xl font-semibold tracking-tight tabular-nums">{clock(hour)}</span>
            <Slider aria-label="Hour of the day" min={0} max={23} value={hour} formatValue={clock} onValueChange={(value) => setHour(Number(value))} />
          </div>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            Cold
            <span aria-hidden className="flex">{[18.5, 20, 21.7, 23.2, 24.8].map((value) => <i key={value} className="h-2 w-6" style={{ background: tint(value) }} />)}</span>
            warm
          </p>
        </div>

        <div className="flex flex-col lg:border-l lg:pl-8">
          <p className="text-sm text-muted-foreground">{floor.name === "G" ? "Ground floor" : `Floor ${floor.name}`}</p>
          <h2 className="font-heading text-2xl font-semibold tracking-tight">{floor.tenant}</h2>
          <p className="mt-1 text-sm">{issue ? `${troubleWords[issue]} for ${count(own.people)} at ${clock(hour)}.` : <span className="text-muted-foreground">{own.people ? `Fine for ${count(own.people)} at ${clock(hour)}.` : `Nobody is here at ${clock(hour)}.`}</span>}</p>

          <div className="my-6"><FloorDay floor={floor} set={sets[floor.id]} hour={hour} onHour={setHour} /></div>

          <div className="mt-auto border-t pt-4">
            <div className="flex items-center gap-3">
              <span className="flex-1 text-sm font-medium">Keep it at</span>
              <Button variant="outline" size="icon-lg" aria-label="Half a degree cooler" onClick={() => move(-0.5)} disabled={sets[floor.id] <= 17}><MinusIcon /></Button>
              <span className="w-16 text-center font-heading text-2xl font-semibold tracking-tight tabular-nums">{degrees(sets[floor.id])}</span>
              <Button variant="outline" size="icon-lg" aria-label="Half a degree warmer" onClick={() => move(0.5)} disabled={sets[floor.id] >= 25}><PlusIcon /></Button>
            </div>
            <p className="mt-4 flex items-baseline justify-between gap-4 text-sm" aria-live="polite">
              <span className="text-muted-foreground">The whole building uses</span>
              <span><NumberTicker className="font-medium" value={Math.round(power)} /> kWh a day</span>
            </p>
            <p className="mt-1 flex min-h-8 items-center justify-between gap-4 text-sm">
              <span className={change < 0 ? "text-success" : change > 0 ? "text-warning" : "text-muted-foreground"}>{change === 0 ? "As set by the caretaker" : `${Math.abs(change)} kWh ${change < 0 ? "less" : "more"} than before`}</span>
              {JSON.stringify(sets) !== JSON.stringify(normal) ? <Button variant="ghost" size="sm" onClick={() => setSets(normal)}>Undo</Button> : null}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
