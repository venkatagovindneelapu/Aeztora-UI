"use client"

import { ArrowRightIcon } from "lucide-react"

import { length, money, services, type Service } from "./data"

/** Pressing a row chooses it and moves on. Pointing at one marks its parts on the bike. */
export function ServiceStep({
  chosen,
  onPreview,
  onChoose,
}: {
  chosen?: string
  onPreview: (service?: Service) => void
  onChoose: (service: Service) => void
}) {
  return (
    <ul className="divide-y" onPointerLeave={() => onPreview(undefined)}>
      {services.map((service) => (
        <li key={service.id}>
          <button
            type="button"
            aria-pressed={service.id === chosen}
            onPointerEnter={() => onPreview(service)}
            onFocus={() => onPreview(service)}
            onBlur={() => onPreview(undefined)}
            onClick={() => onChoose(service)}
            className="group/service grid w-full grid-cols-[minmax(0,1fr)_auto_1rem] items-center gap-x-4 px-4 py-3.5 text-left text-sm outline-none transition-colors hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-pressed:bg-muted/60 sm:px-5"
          >
            <span className="grid gap-0.5">
              <span className="text-[0.9375rem] font-medium">{service.name}</span>
              <span className="text-pretty text-muted-foreground">{service.text}</span>
            </span>
            <span className="grid justify-items-end gap-0.5 tabular-nums">
              <span className="text-[0.9375rem] font-semibold">{money(service.price)}</span>
              <span className="text-muted-foreground">{length(service.minutes)}</span>
            </span>
            <ArrowRightIcon
              aria-hidden
              className="size-4 text-muted-foreground/60 transition-[translate,color] duration-150 group-hover/service:translate-x-0.5 group-hover/service:text-foreground motion-reduce:transition-none"
            />
          </button>
        </li>
      ))}
    </ul>
  )
}
