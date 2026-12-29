"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { NumberTicker } from "@/components/ui/number-ticker"
import { facePhoto } from "@/lib/sample-photos"

import { chapters } from "./data"

export function StoryThreePhotos() {
  const [at, setAt] = React.useState(chapters.length - 1)
  const chapter = chapters[at]

  return (
    <section
      aria-labelledby="story-three-photos-title"
      className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[auto_minmax(0,1fr)]">
          <div>
            <h2 id="story-three-photos-title" className="font-heading text-lg font-medium sm:text-xl">
              How long people wait for a boat from Tiller &amp; Rowe
            </h2>
            <p className="mt-3 flex items-baseline gap-3 sm:gap-5">
              <NumberTicker
                value={chapter.months}
                duration={0.9}
                className="text-[9rem] leading-[0.95] font-semibold tracking-[-0.07em] sm:text-[17rem]"
              />
              <span className="text-2xl font-medium tracking-tight sm:text-4xl">months</span>
            </p>
          </div>
          <div aria-live="polite" className="min-h-40 lg:max-w-md lg:justify-self-end lg:pb-8">
            <h3 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{chapter.title}</h3>
            <p className="mt-3 text-pretty text-muted-foreground">{chapter.text}</p>
          </div>
        </div>

        <div className="mt-8 flex h-144 flex-col gap-1.5 sm:mt-10 sm:h-128 sm:flex-row sm:gap-2">
          {chapters.map((item, index) => {
            const on = index === at
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                aria-label={`${item.id}: ${item.title}`}
                onClick={() => setAt(index)}
                className={cn(
                  "group relative min-h-0 min-w-0 basis-0 overflow-hidden border bg-muted transition-[flex-grow] duration-600 ease-[cubic-bezier(0.2,0.8,0.2,1)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
                  on ? "grow-[5]" : "grow"
                )}
              >
                {/* The photo keeps its size while the box around it opens. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.photo}
                  alt={item.alt}
                  className={cn(
                    "absolute top-1/2 left-1/2 h-104 w-full max-w-none -translate-1/2 object-cover transition-[filter,scale] duration-600 sm:h-full sm:w-240 motion-reduce:transition-none",
                    !on && "brightness-60 grayscale group-hover:brightness-90 group-hover:grayscale-0"
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 px-3 py-1.5 text-sm font-medium tabular-nums sm:text-base",
                    on ? "bg-brand text-brand-foreground" : "bg-background text-foreground"
                  )}
                >
                  {item.id}
                </span>
              </button>
            )
          })}
        </div>

        <figure className="mt-10 grid gap-x-16 gap-y-5 border-t pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <blockquote className="max-w-3xl text-xl font-medium tracking-tight text-pretty sm:text-2xl">
            We did not learn to build faster. We learned which boat was waiting for what.
          </blockquote>
          <figcaption className="flex items-center gap-3 text-sm">
            <Avatar size="lg">
              <AvatarImage src={facePhoto("Walter Rowe")} alt="" />
              <AvatarFallback>WR</AvatarFallback>
            </Avatar>
            <span>
              <span className="block font-medium">Walter Rowe</span>
              <span className="text-muted-foreground">Third owner of the yard</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
