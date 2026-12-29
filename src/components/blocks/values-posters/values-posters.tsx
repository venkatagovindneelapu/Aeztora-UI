"use client"

import * as React from "react"
import { RotateCwIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { posters } from "./data"

const hang = ["lg:mt-0", "lg:mt-24", "lg:mt-8", "lg:mt-32"]

export function ValuesPosters() {
  const [turned, setTurned] = React.useState<string[]>([])

  return (
    <section aria-labelledby="values-posters-title" className="w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 id="values-posters-title" className="max-w-4xl font-heading text-5xl leading-[0.95] font-semibold tracking-tight text-balance sm:text-7xl">
          Four rules, printed so we can&apos;t deny them
        </h2>
        <p className="text-lg">Turn one over to see how we keep it.</p>
      </div>

      <ul className="mt-10 grid items-start gap-x-4 gap-y-8 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-5">
        {posters.map(({ id, title, Face, rule, how, count }, index) => {
          const back = turned.includes(id)
          return (
            <li key={id} className={cn("perspective-distant", hang[index])}>
              <button
                type="button"
                aria-pressed={back}
                aria-label={`${title}. Turn the poster over`}
                aria-describedby={back ? `${id}-back` : undefined}
                onClick={() => setTurned((ids) => (back ? ids.filter((other) => other !== id) : [...ids, id]))}
                className={cn(
                  "group/poster relative block aspect-3/4 w-full cursor-pointer text-left transition-transform duration-500 ease-[cubic-bezier(0.3,0,0.1,1)] outline-none transform-3d focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none",
                  back ? "rotate-y-180" : "hover:-rotate-2"
                )}
              >
                <span className="absolute inset-0 block backface-hidden">
                  <Face />
                </span>
                <span
                  id={`${id}-back`}
                  aria-hidden={!back}
                  className="absolute inset-0 flex rotate-y-180 flex-col justify-between bg-foreground p-[7%] text-background backface-hidden"
                >
                  <span className="font-heading text-3xl leading-[1.02] font-semibold tracking-tight text-pretty xl:text-4xl">{rule}</span>
                  <span className="block">
                    <span className="block text-base leading-snug text-pretty xl:text-lg xl:leading-snug">{how}</span>
                    <span className="mt-4 block border-t-2 border-current pt-3 text-base font-semibold text-pretty">{count}</span>
                  </span>
                </span>
              </button>
              <p className="mt-3 flex items-center justify-between gap-3 text-base font-medium">
                {title}
                <RotateCwIcon
                  aria-hidden
                  className={cn("size-4 transition-transform duration-500 motion-reduce:transition-none", back && "rotate-180 text-brand")}
                />
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
