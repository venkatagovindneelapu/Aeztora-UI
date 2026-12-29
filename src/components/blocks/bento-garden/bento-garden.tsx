"use client"

import * as React from "react"
import { CheckIcon, ShovelIcon, TriangleAlertIcon } from "lucide-react"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Pattern } from "@/components/ui/pattern"
import { cn } from "@/lib/utils"
import { beds, borders, firstPlan, months, neighbours, plants } from "./data"
import { Planting, PlantTop } from "./planting"

const box = "min-w-0 rounded-xl border bg-card p-5 shadow-raised sm:p-6"
const focus = "outline-none focus-visible:ring-3 focus-visible:ring-ring"

export function BentoGarden() {
  const [plan, setPlan] = React.useState(firstPlan)
  const [seed, setSeed] = React.useState<string | null>("cabbage")
  const [month, setMonth] = React.useState<number | null>(null)
  const plantIn = (bed: string) => plants.find((plant) => plant.id === plan[bed])
  const talks = borders.flatMap((border) => {
    const said = neighbours(plan[border.beds[0]], plan[border.beds[1]])
    return said ? [{ ...border, good: said[0], text: said[1] }] : []
  })
  const quarrels = talks.filter((talk) => !talk.good)
  const shown = [...quarrels, ...talks.filter((talk) => talk.good)].filter((talk, i, list) => list.findIndex((other) => other.text === talk.text) === i).slice(0, 4)
  const kilos = beds.reduce((sum, bed) => sum + (plantIn(bed.id)?.kilos ?? 0) * bed.metres, 0)
  const growing = plants.filter((plant) => Object.values(plan).includes(plant.id))
  const tool = plants.find((plant) => plant.id === seed)

  return (
    <section className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 pb-4 md:col-span-2 lg:col-span-4 lg:pr-6">
            <h2 className="font-heading text-4xl leading-none font-semibold tracking-tight text-balance sm:text-5xl">Thirty square metres, planned before the snow melts</h2>
            <p className="text-sm text-pretty text-muted-foreground">Take a seed below, then press a bed. Good neighbours get a tick on the path between them.</p>
          </div>

          <div className="relative overflow-hidden rounded-xl bg-muted p-3 ring-1 ring-foreground/10 md:col-span-2 lg:col-span-8 lg:row-span-3">
            <Pattern variant="dots" size={9} />
            <div className="relative grid h-[26rem] grid-cols-6 grid-rows-5 gap-4 sm:h-[34rem] lg:h-full lg:min-h-[34rem]">
              {beds.map((bed) => {
                const plant = plantIn(bed.id)
                const ripe = month === null || !!plant?.months.includes(month)
                return (
                  <button
                    key={bed.id}
                    type="button"
                    aria-label={`Bed ${bed.id}, ${bed.metres} square metres, ${plant?.name ?? "empty"}. ${tool ? `Plant ${tool.name.toLowerCase()}` : "Dig it over"}`}
                    onClick={() => setPlan({ ...plan, [bed.id]: seed })}
                    className={cn("group relative overflow-hidden rounded-lg border-4 border-foreground/25 bg-card text-left transition-colors hover:border-foreground/60", focus, bed.place)}
                  >
                    {plant && <span key={plant.id} className="absolute inset-0 animate-in duration-500 fade-in zoom-in-75 motion-reduce:animate-none"><Planting plant={plant} className={cn("transition-opacity duration-300", !ripe && "opacity-15")} /></span>}
                    <span className="absolute bottom-0 left-0 flex max-w-full items-center gap-1.5 bg-card px-2 py-1 text-xs font-medium"><span className="text-muted-foreground">{bed.id}</span><span className={cn("truncate", bed.id === "F" && "max-sm:sr-only")}>{plant?.name ?? "Empty"}</span></span>
                  </button>
                )
              })}
              {talks.map((talk) => (
                <span key={talk.beds.join("")} aria-hidden className={cn("pointer-events-none absolute grid size-6 -translate-1/2 animate-in place-items-center rounded-full text-background shadow-floating duration-300 zoom-in-50 motion-reduce:animate-none", talk.good ? "bg-success" : "bg-warning")} style={{ left: `${talk.x}%`, top: `${talk.y}%` }}>
                  {talk.good ? <CheckIcon className="size-4" strokeWidth={3} /> : <TriangleAlertIcon className="size-3.5" strokeWidth={2.5} />}
                </span>
              ))}
            </div>
          </div>

          <div className={cn(box, "lg:col-span-4")}>
            <h3 className="text-sm font-medium">Seed box</h3>
            <div role="group" aria-label="Seeds" className="mt-3 grid grid-cols-4 gap-1.5">
              {plants.map((plant) => (
                <button key={plant.id} type="button" aria-pressed={seed === plant.id} onClick={() => setSeed(plant.id)} className={cn("flex min-w-0 flex-col items-center gap-1 rounded-lg border px-1 pt-2 pb-1.5 text-xs transition-colors hover:bg-muted aria-pressed:border-foreground aria-pressed:bg-muted", focus)}>
                  <PlantTop plant={plant} className="size-9" />{plant.name}
                </button>
              ))}
              <button type="button" aria-pressed={seed === null} onClick={() => setSeed(null)} className={cn("flex min-w-0 flex-col items-center gap-1 rounded-lg border px-1 pt-2 pb-1.5 text-xs transition-colors hover:bg-muted aria-pressed:border-foreground aria-pressed:bg-muted", focus)}>
                <ShovelIcon aria-hidden className="m-1.5 size-6" strokeWidth={1.5} />Dig over
              </button>
            </div>
          </div>

          <div className={cn(box, "lg:col-span-4")}>
            <h3 className="flex justify-between text-sm"><span className="font-medium">On the path</span><span className="text-muted-foreground">{quarrels.length ? `${quarrels.length} to move` : "All get on"}</span></h3>
            <ul aria-live="polite" className="mt-3 grid min-h-28 content-start gap-2 text-sm">
              {shown.map((talk) => <li key={talk.text} className="flex gap-2.5">{talk.good ? <CheckIcon aria-label="Good" className="mt-0.5 size-4 shrink-0 text-success" /> : <TriangleAlertIcon aria-label="Bad" className="mt-0.5 size-4 shrink-0 text-warning" />}{talk.text}</li>)}
              {!shown.length && <li className="text-muted-foreground">Nobody here has an opinion about anybody.</li>}
            </ul>
          </div>

          <div className={cn(box, "flex flex-col justify-between gap-4 md:max-lg:col-span-2 lg:col-span-3")}>
            <h3 className="text-sm font-medium">In one summer, about</h3>
            <p className="font-heading text-7xl leading-none font-semibold tracking-tighter"><NumberTicker value={Math.round(kilos)} duration={0.4} /> <span className="text-xl font-medium tracking-normal">kg</span></p>
            <p className="text-sm text-muted-foreground">{Object.values(plan).filter(Boolean).length} of 7 beds planted</p>
          </div>

          <div className={cn(box, "md:col-span-2 lg:col-span-9")}>
            <div className="grid grid-cols-[4.5rem_repeat(12,minmax(0,1fr))] gap-x-0.5 gap-y-1.5 text-xs sm:grid-cols-[6rem_repeat(12,minmax(0,1fr))] sm:gap-x-1">
              <h3 className="self-center text-sm font-medium">To pick</h3>
              {months.map((name, i) => <button key={name} type="button" aria-label={`Show what is ripe in ${name}`} aria-pressed={month === i} onClick={() => setMonth(month === i ? null : i)} className={cn("h-8 text-center font-medium text-muted-foreground hover:text-foreground aria-pressed:bg-foreground aria-pressed:text-background", focus)}><span className="sm:hidden">{name[0]}</span><span className="max-sm:hidden">{name}</span></button>)}
              {growing.map((plant) => (
                <React.Fragment key={plant.id}>
                  <span className="truncate">{plant.name}</span>
                  {months.map((name, i) => <span key={name} className={cn("h-4 transition-colors duration-300", plant.months.includes(i) ? (month === null || month === i ? "bg-success" : "bg-success/35") : "bg-foreground/6")} />)}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
