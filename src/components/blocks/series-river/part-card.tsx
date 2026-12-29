"use client"

import { BellIcon, CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import type { Part } from "./data"

export function PartCard({ part, number, right, read, told, onRead, onTell }: { part: Part; number: number; right: boolean; read: boolean; told: boolean; onRead: () => void; onTell: () => void }) {
  return (
    <article className={`grid content-center gap-x-5 gap-y-4 ${right ? "lg:grid-cols-[11rem_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_11rem]"}`}>
      <img
        src={part.photo}
        alt={part.alt}
        loading="lazy"
        className={`hidden aspect-[4/5] w-full object-cover sm:block sm:max-lg:aspect-[3/2] ${right ? "" : "lg:order-2"} ${part.out ? "opacity-45 grayscale" : ""}`}
      />
      <div className={`self-center ${right ? "" : "lg:text-right"}`}>
        <p className="font-mono text-xs text-muted-foreground tabular-nums">
          {part.km} km, {part.place}
        </p>
        <h3 className="mt-2 font-heading text-xl leading-tight font-semibold tracking-tight text-balance sm:text-2xl">
          {part.out ? (
            <span className="text-muted-foreground">{part.title}</span>
          ) : (
            <a href="#part" className="underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
              {part.title}
            </a>
          )}
        </h3>
        <p className="mt-2 text-sm text-pretty text-muted-foreground">{part.text}</p>
        {part.opening && <p className="mt-3 hidden font-serif text-pretty italic sm:block">{part.opening}</p>}
        <div className={`mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 ${right ? "" : "lg:flex-row-reverse"}`}>
          {part.out ? (
            <Button variant="outline" aria-pressed={told} aria-label={`Tell me when part ${number} is out`} onClick={onTell}>
              {told ? <CheckIcon data-icon="inline-start" /> : <BellIcon data-icon="inline-start" />}
              {told ? "We will tell you" : "Tell me"}
            </Button>
          ) : (
            <Button variant={read ? "ghost" : "outline"} aria-pressed={read} aria-label={`Part ${number}, read`} onClick={onRead}>
              <CheckIcon data-icon="inline-start" className={read ? "text-brand" : "opacity-40"} />
              {read ? "Read" : "Mark as read"}
            </Button>
          )}
          <span className="text-xs text-muted-foreground tabular-nums">{part.out ? `Out on ${part.out}` : `${part.minutes} min`}</span>
        </div>
      </div>
    </article>
  )
}
