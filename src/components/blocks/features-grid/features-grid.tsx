import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Frame } from "@/components/ui/frame"
import { KbdShortcut } from "@/components/ui/kbd"

import { features } from "./features"
import { QuickAdd } from "./quick-add"

export function FeaturesGrid() {
  return (
    <section
      aria-labelledby="features-grid-title"
      className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end">
          <h2
            id="features-grid-title"
            className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            A calendar for people who would rather type
          </h2>
          <div>
            <p className="text-pretty text-muted-foreground sm:text-base">
              Daybook does the twelve small things other calendars hide in
              menus. And one big one, in the middle.
            </p>
            <Button variant="link" className="mt-2 h-auto px-0">
              All {features.length + 28} shortcuts
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
        </div>

        {/* The lines between cells are the gaps: the frame's colour shows through one pixel wide. */}
        <Frame className="mt-10 grid grid-cols-2 gap-px bg-border text-sm lg:mt-14 lg:grid-cols-4 dark:bg-secondary">
          <div className="col-span-2 bg-background lg:col-start-2 lg:row-span-2 lg:row-start-2">
            <QuickAdd />
          </div>
          {features.map(({ icon: Icon, title, text, keys, fact }, index) => (
            <div
              key={title}
              className="group flex flex-col bg-background p-4 transition-colors hover:bg-muted/50 sm:p-5 lg:min-h-44"
            >
              <div className="flex items-center justify-between">
                <Icon aria-hidden className="size-4.5 text-muted-foreground transition-colors group-hover:text-foreground" />
                <span className="font-mono text-[0.6875rem] text-muted-foreground tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-4 font-medium sm:mt-6">{title}</h3>
              <p className="mt-1 text-pretty text-muted-foreground">{text}</p>
              <p className="mt-auto pt-4">
                {keys ? (
                  <KbdShortcut keys={keys} className="flex" />
                ) : (
                  <span className="flex h-5 items-center font-mono text-[0.6875rem] tracking-wide text-muted-foreground uppercase">
                    {fact}
                  </span>
                )}
              </p>
            </div>
          ))}
        </Frame>
      </div>
    </section>
  )
}
