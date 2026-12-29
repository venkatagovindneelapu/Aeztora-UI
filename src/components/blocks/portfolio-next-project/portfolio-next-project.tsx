import { ArrowRightIcon } from "lucide-react"

import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

/**
 * The prints of the next project, bottom one first. They lie in a loose pile and fan out like a hand of cards.
 * Sample photos. Put your own in their place.
 */
const prints = [
  { photo: samplePhoto("buoy"), rest: "-translate-x-[24%] -rotate-9", fan: "group-hover:-translate-x-[54%] group-hover:-rotate-14 group-focus-visible:-translate-x-[54%] group-focus-visible:-rotate-14" },
  { photo: samplePhoto("hull"), rest: "-translate-x-[10%] -rotate-4", fan: "group-hover:-translate-x-[32%] group-hover:-translate-y-[7%] group-hover:-rotate-7 group-focus-visible:-translate-x-[32%] group-focus-visible:-translate-y-[7%] group-focus-visible:-rotate-7" },
  { photo: samplePhoto("low-tide"), rest: "-translate-y-[3%] rotate-1", fan: "group-hover:-translate-y-[9%] group-hover:rotate-0 group-focus-visible:-translate-y-[9%] group-focus-visible:rotate-0" },
  { photo: samplePhoto("tide-boats"), rest: "translate-x-[12%] rotate-5", fan: "group-hover:translate-x-[22%] group-hover:rotate-8 group-focus-visible:translate-x-[22%] group-focus-visible:rotate-8" },
]

export function PortfolioNextProject() {
  return (
    <section aria-labelledby="next-project-title" className="w-full overflow-hidden bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between gap-4 border-t pt-4 text-sm">
          <h2 id="next-project-title" className="font-medium">
            Next series
          </h2>
          <a href="#work" className="text-muted-foreground underline decoration-foreground/25 underline-offset-4 outline-none hover:text-foreground hover:decoration-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
            Back to all work
          </a>
        </div>

        <a href="#work" className="group grid items-center gap-x-10 gap-y-12 py-12 outline-none md:grid-cols-[1.15fr_1fr] md:py-24">
          <span>
            <span className="block font-heading text-[clamp(5.5rem,17vw,14rem)] leading-[0.8] font-normal tracking-tighter transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:translate-x-2 group-focus-visible:translate-x-2 motion-reduce:transition-none">
              Low water
            </span>
            <span className="mt-8 grid max-w-md grid-cols-[1fr_auto] items-end gap-6 text-sm">
              <span className="text-pretty text-muted-foreground">Four harbours in the six hours when nobody can leave. 36 photographs, 2023.</span>
              <span className="flex size-12 items-center justify-center border border-foreground transition-colors duration-300 group-hover:bg-foreground group-hover:text-background group-focus-visible:bg-foreground group-focus-visible:text-background">
                <ArrowRightIcon aria-hidden className="size-5" />
              </span>
            </span>
          </span>

          <span className="relative mx-auto block aspect-[4/3] w-3/5 md:w-[62%]">
            {prints.map((print, index) => (
              <span
                key={print.photo}
                style={{ transitionDelay: `${index * 25}ms` }}
                className={cn("absolute inset-0 origin-bottom bg-card p-2 pb-7 shadow-floating ring-1 ring-foreground/10 transition-[translate,rotate] duration-600 ease-[cubic-bezier(0.2,0.9,0.2,1)] motion-reduce:transition-none", print.rest, print.fan)}
              >
                <img src={print.photo} alt="" className="size-full object-cover" />
              </span>
            ))}
          </span>
        </a>
      </div>
    </section>
  )
}
