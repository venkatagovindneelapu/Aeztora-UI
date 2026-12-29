"use client"

import * as React from "react"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PhotoText } from "@/components/ui/photo-text"
import { cn } from "@/lib/utils"

import { colours } from "./data"

/** A new collection in one word per colour. The word is the window, the photo is the colour. */
export function BannerPhotoLetters() {
  const [at, setAt] = React.useState(0)
  const colour = colours[at]

  return (
    <section aria-label="New colours" className="w-full overflow-clip border-b bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-5 pb-6 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between gap-4 text-sm">
          <h2 className="font-medium">Four new colours of wool, at Hollin Weavers</h2>
          <p className="text-muted-foreground max-sm:hidden">From 4 March</p>
        </div>

        {/* Every word stands in the same window, so nothing moves when the colour changes. */}
        <div className="@container my-4 sm:my-6">
          <div className="relative h-[27cqw]">
            {colours.map((item, index) => (
              <p
                key={item.id}
                aria-hidden={index !== at}
                style={{ fontSize: `${item.size}cqw` }}
                className={cn("absolute inset-x-0 top-1/2 -translate-y-1/2 text-center leading-none whitespace-nowrap transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none", index === at ? "opacity-100" : "pointer-events-none translate-y-[-38%] opacity-0")}
              >
                <PhotoText src={item.photo} drift="pointer">
                  {item.word}
                </PhotoText>
              </p>
            ))}
          </div>
        </div>

        <div className="grid items-end gap-x-10 gap-y-5 lg:grid-cols-[auto_minmax(0,1fr)_auto]">
          <fieldset>
            <legend className="sr-only">Pick a colour</legend>
            <div className="flex gap-1.5">
              {colours.map((item, index) => (
                <label key={item.id} className="group relative block w-18 cursor-pointer sm:w-22">
                  <input type="radio" name="wool-colour" aria-label={item.word} checked={index === at} onChange={() => setAt(index)} className="peer sr-only" />
                  <span className="block h-12 overflow-hidden peer-focus-visible:ring-3 peer-focus-visible:ring-ring">
                    <img src={item.photo} alt="" className="size-full object-cover transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none" />
                  </span>
                  <span aria-hidden className={cn("mt-1 block h-0.5 origin-left bg-foreground transition-transform duration-300 motion-reduce:transition-none", index === at ? "scale-x-100" : "scale-x-0")} />
                </label>
              ))}
            </div>
          </fieldset>
          <p aria-live="polite" className="max-w-sm text-pretty">
            {colour.text} <span className="text-muted-foreground tabular-nums">{colour.pieces}.</span>
          </p>
          <Button size="lg" nativeButton={false} render={<a href={`#${colour.id}`} />} className="max-lg:w-fit">
            See this colour
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  )
}
