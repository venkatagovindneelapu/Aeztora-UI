"use client"

import * as React from "react"
import { useInView } from "motion/react"
import { PhoneIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { codes, difference, lamps, order, type Light } from "./data"
import { Fix } from "./fix"
import { Dots, Lamp } from "./lamp"

const tones = lamps.map((lamp) => lamp.lit)

export function HelpLightCode() {
  const [lights, setLights] = React.useState<Light[]>(codes[0].lights)
  const front = React.useRef<HTMLDivElement>(null)
  const seen = useInView(front)
  const sorted = codes.toSorted((a, b) => difference(a.lights, lights) - difference(b.lights, lights))
  const code = sorted[0]
  const wrong = code.lights.map((light, index) => light !== lights[index])
  const exact = !wrong.includes(true)

  const press = (index: number) => setLights(lights.map((light, at) => (at === index ? order[(order.indexOf(light) + 1) % order.length] : light)))
  const show = (next: Light[]) => {
    setLights(next)
    front.current?.scrollIntoView({ block: "nearest" })
  }

  return (
    <section className="w-full bg-background py-14 text-foreground sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Help for the Wrenfield B2 boiler</p>
            <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Which lamps are on?</h1>
          </div>
          <p className="max-w-xs text-pretty text-muted-foreground">Press each lamp until it looks like yours. The right help appears below.</p>
        </div>

        <div ref={front} className="mt-8 scroll-mt-6 rounded-xl bg-muted p-1 ring-1 ring-foreground/5">
          <div className="grid grid-cols-4 overflow-hidden rounded-lg bg-card shadow-raised ring-1 ring-foreground/10">
            {lamps.map((lamp, index) => (
              <Lamp key={lamp.id} name={lamp.name} lit={lamp.lit} halo={lamp.halo} light={lights[index]} moving={seen} wrong={wrong[index]} onPress={() => press(index)} />
            ))}
          </div>
          <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-6 gap-y-1 px-3 py-1.5 text-sm">
            <p aria-live="polite">
              {exact ? (
                <span className="text-muted-foreground">This is a known pattern.</span>
              ) : (
                <>
                  <span className="font-medium text-warning">No pattern looks exactly like this.</span> <span className="text-muted-foreground">Below is the nearest one.</span>
                </>
              )}
            </p>
            {exact ? null : (
              <Button size="sm" variant="outline" onClick={() => setLights(code.lights)}>
                Show that pattern
              </Button>
            )}
          </div>
        </div>

        <div className="mt-12">
          <Fix key={code.id} code={code} exact={exact} />
        </div>

        <div className="mt-16 grid gap-x-12 gap-y-6 border-t pt-8 lg:grid-cols-[14rem_1fr]">
          <div>
            <h2 className="font-heading text-lg font-semibold">All nine patterns</h2>
            <p className="mt-1 text-sm text-muted-foreground">From left to right: power, water, flame, link.</p>
            <Button variant="outline" className="mt-4" nativeButton={false} render={<a href="#call" />}>
              <PhoneIcon data-icon="inline-start" />
              Call a fitter
            </Button>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {codes.map((item) => (
              <li key={item.id} className="border-b">
                <button
                  type="button"
                  onClick={() => show(item.lights)}
                  aria-pressed={item.id === code.id && exact}
                  className={cn("flex min-h-11 w-full items-center gap-4 px-1 text-left text-sm outline-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50", item.id === code.id && exact ? "font-medium" : "text-muted-foreground hover:text-foreground")}
                >
                  <Dots lights={item.lights} tones={tones} />
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
