"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { tidy, type Country, type Kind, type Piece } from "./read-address"

const zones: Record<Country, string> = { Netherlands: "NL", "United Kingdom": "GB", "United States": "US", Germany: "DE" }

/** Bars worked out from the postcode, so the same address always gets the same ones. */
function bars(code: string) {
  let seed = [...code].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 9973, 7)
  return Array.from({ length: 58 }, () => (seed = (seed * 137 + 71) % 9973) % 4)
}

const upper = (value: string) => value.toLocaleUpperCase("en-US")

/** The printed label. A line that is missing stays as an empty rule with its name. */
export function ParcelLabel({ pieces, country, ref }: { pieces: Piece[]; country?: Country; ref: React.Ref<HTMLDivElement> }) {
  const of = (kind: Kind) => pieces.find((piece) => piece.kind === kind)?.value
  const line = (kind: Kind, name: string, className?: string) =>
    of(kind) ? (
      <span data-line={kind} className={cn("inline-block", className)}>
        {kind === "mail" ? of(kind) : tidy(of(kind) ?? "")}
      </span>
    ) : (
      <span className="inline-block min-w-32 border-b border-dashed border-warning text-base font-normal text-muted-foreground">{name} is missing</span>
    )
  const code = of("postcode") ?? ""
  const codeFirst = country === "Netherlands" || country === "Germany" || !country

  return (
    <div ref={ref} aria-label="Parcel label" role="group" className="border-2 border-foreground bg-card text-card-foreground">
      <div className="flex items-stretch justify-between border-b-2 border-foreground">
        <p className="flex items-center px-4 font-heading text-6xl leading-none font-semibold tracking-tighter sm:px-5 sm:text-7xl">{country ? zones[country] : "??"}</p>
        <div className="flex flex-col justify-between border-l-2 border-foreground p-3 text-right font-mono text-[0.6875rem] uppercase">
          <span>Pennant Post</span>
          <span className="text-muted-foreground">1.2 kg</span>
          <span className="text-muted-foreground">No signature</span>
        </div>
      </div>
      <div className="min-h-56 p-4 text-xl leading-snug font-medium sm:p-5 sm:text-2xl">
        <p className="mb-2 font-mono text-[0.6875rem] font-normal text-muted-foreground uppercase">To</p>
        <p>{line("name", "Name")}</p>
        {of("company") ? <p>{line("company", "")}</p> : null}
        <p>{line("street", "Street")}</p>
        {of("extra") ? <p>{line("extra", "")}</p> : null}
        <p className="flex flex-wrap gap-x-2">
          {codeFirst ? line("postcode", "Postcode") : line("city", "City")}
          {codeFirst ? line("city", "City") : line("postcode", "Postcode")}
        </p>
        <p>{country ? upper(country) : null}</p>
      </div>
      <dl className="grid grid-cols-2 border-t border-foreground/30 text-sm">
        <div className="min-w-0 p-3 sm:px-5">
          <dt className="font-mono text-[0.6875rem] text-muted-foreground uppercase">Phone</dt>
          <dd className="mt-0.5 min-h-5 truncate tabular-nums">{of("phone") ? line("phone", "", "block truncate") : "None"}</dd>
        </div>
        <div className="min-w-0 border-l border-foreground/30 p-3 sm:px-5">
          <dt className="font-mono text-[0.6875rem] text-muted-foreground uppercase">Mail</dt>
          <dd className="mt-0.5 min-h-5 truncate">{of("mail") ? line("mail", "", "block truncate") : "None"}</dd>
        </div>
      </dl>
      <div className="flex items-end justify-between gap-6 border-t-2 border-foreground p-4 sm:px-5">
        <span aria-hidden className={cn("flex h-16 flex-1 items-stretch gap-[2px] overflow-hidden", !code && "opacity-20")}>
          {bars(code).map((width, i) => (
            <span key={i} className="bg-foreground" style={{ flexGrow: width + 0.6 }} />
          ))}
        </span>
        <span className="font-mono text-sm font-medium whitespace-nowrap">{code || "No code"}</span>
      </div>
    </div>
  )
}
