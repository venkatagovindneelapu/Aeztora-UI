"use client"

import { ArrowRightIcon } from "lucide-react"

import { BentoCell, BentoGrid } from "@/components/ui/bento-grid"
import { Button } from "@/components/ui/button"
import { Frame } from "@/components/ui/frame"

import { Dishes } from "./dishes"
import { Downloads } from "./downloads"
import { NextPass } from "./next-pass"
import { Price } from "./price"
import { SkyPlot } from "./sky-plot"
import { usePass } from "./use-pass"
import { Waterfall } from "./waterfall"

/** Near black in both themes. One satellite crosses the sky, and four cells read the same moment. */
export function BentoInk() {
  const [view, pass] = usePass()

  return (
    <section
      aria-labelledby="bento-ink-title"
      className="dark w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:items-end">
          <h2
            id="bento-ink-title"
            className="text-5xl leading-[0.95] font-semibold tracking-[-0.05em] text-balance sm:text-7xl lg:text-8xl"
          >
            Rent the sky by the minute
          </h2>
          <div>
            <p className="max-w-sm text-pretty text-muted-foreground sm:text-lg">
              Perigee points a dish at your satellite and hands you the data. No ground station to
              build, no contract to sign.
            </p>
            <Button size="lg" className="mt-6 px-3.5">
              Add your satellite
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
        </div>

        <div ref={view} className="mt-12 sm:mt-16">
          <Frame variant="plus">
            <BentoGrid
              look="flat"
              columns={4}
              className="[--bento-row:--spacing(70)] *:data-[slot=bento-grid-track]:overflow-clip *:data-[slot=bento-grid-track]:rounded-none *:data-[slot=bento-grid-track]:ring-0"
            >
              <BentoCell>
                <Dishes />
              </BentoCell>
              <BentoCell>
                <NextPass pass={pass} />
              </BentoCell>
              <BentoCell colSpan={2} rowSpan={2}>
                <SkyPlot pass={pass} />
              </BentoCell>
              <BentoCell colSpan={2}>
                <Waterfall pass={pass} />
              </BentoCell>
              <BentoCell>
                <Price pass={pass} />
              </BentoCell>
              <BentoCell colSpan={3}>
                <Downloads />
              </BentoCell>
            </BentoGrid>
          </Frame>
        </div>
      </div>
    </section>
  )
}
