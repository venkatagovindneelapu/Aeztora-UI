"use client"

import * as React from "react"
import { CheckIcon, RotateCcwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tray,
  TrayAction,
  TrayFooter,
  TrayHeader,
  TraySheet,
  TrayTitle,
} from "@/components/ui/tray"
import { cn } from "@/lib/utils"

import { AddRiskDialog } from "./add-risk-dialog"
import type { Risk, Score } from "./data"

const words: Record<Score, string> = { 1: "Low", 2: "Medium", 3: "High" }
const scores: Score[] = [1, 2, 3]

const level = (score: number) =>
  score >= 6
    ? { word: "High", text: "text-destructive", cell: "bg-destructive/12 dark:bg-destructive/20" }
    : score >= 3
      ? { word: "Medium", text: "text-warning", cell: "bg-warning/12 dark:bg-warning/18" }
      : { word: "Low", text: "text-muted-foreground", cell: "bg-foreground/5" }

/** Chance runs up, harm runs right. A number is how many risks sit there. */
function Matrix({
  risks,
  spot,
  onSpot,
}: {
  risks: Risk[]
  spot: string | null
  onSpot: (spot: string | null) => void
}) {
  return (
    <div className="grid grid-cols-[4rem_repeat(3,minmax(0,1fr))] gap-0.5 sm:grid-cols-[auto_repeat(3,2.75rem)] text-xs text-muted-foreground">
      {[...scores].reverse().map((chance) => (
        <React.Fragment key={chance}>
          <span className="flex items-center pr-2">{words[chance]}</span>
          {scores.map((harm) => {
            const id = `${chance}-${harm}`
            const count = risks.filter(
              (risk) => risk.chance === chance && risk.harm === harm
            ).length
            return (
              <button
                key={id}
                type="button"
                disabled={!count}
                aria-pressed={spot === id}
                aria-label={`${words[chance]} chance, ${words[harm].toLowerCase()} harm: ${count}`}
                onClick={() => onSpot(spot === id ? null : id)}
                className={cn(
                  "flex h-9 items-center justify-center rounded-md text-sm font-medium sm:h-11 outline-none enabled:text-foreground enabled:hover:ring-1 enabled:hover:ring-foreground/25 enabled:hover:ring-inset focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:ring-1 aria-pressed:ring-foreground aria-pressed:ring-inset",
                  level(chance * harm).cell
                )}
              >
                {count || ""}
              </button>
            )
          })}
        </React.Fragment>
      ))}
      <span />
      {scores.map((harm) => (
        <span key={harm} className="pt-1 text-center">
          {words[harm]}
        </span>
      ))}
      <span />
      <span className="col-span-3 text-center">Harm</span>
    </div>
  )
}

export function Risks({
  risks,
  owners,
  onAdd,
  onClose,
}: {
  risks: Risk[]
  owners: string[]
  onAdd: (risk: Omit<Risk, "id">) => void
  onClose: (id: string, closed: boolean) => void
}) {
  const [spot, setSpot] = React.useState<string | null>(null)
  const [closed, setClosed] = React.useState(false)

  const open = risks.filter((risk) => !risk.closed)
  const shown = risks
    .filter((risk) => Boolean(risk.closed) === closed)
    .filter((risk) => closed || !spot || `${risk.chance}-${risk.harm}` === spot)
    .sort((a, b) => b.chance * b.harm - a.chance * a.harm)

  return (
    <Tray className="[--tray-inset:--spacing(4)]">
      <TrayHeader>
        <TrayTitle>
          <h2>Risks</h2>
        </TrayTitle>
        <span className="text-muted-foreground">{open.length} open</span>
        <TrayAction>
          <AddRiskDialog
            owners={owners}
            onAdd={(risk) => {
              setSpot(null)
              setClosed(false)
              onAdd(risk)
            }}
          />
        </TrayAction>
      </TrayHeader>
      <TraySheet className="grid flex-1 content-start gap-x-6 gap-y-4 sm:grid-cols-[auto_minmax(0,1fr)]">
        <div className="grid content-start gap-2">
          <h3 className="text-xs text-muted-foreground">Chance</h3>
          <Matrix
            risks={open}
            spot={closed ? null : spot}
            onSpot={(next) => {
              setSpot(next)
              setClosed(false)
            }}
          />
        </div>
        <ul className="min-w-0">
          {shown.map((risk) => {
            const { word, text } = level(risk.chance * risk.harm)
            return (
              <li
                key={risk.id}
                className="group/risk flex items-start gap-2 border-t py-2.5 first:border-t-0 first:pt-0"
              >
                <div className="grid min-w-0 flex-1 gap-0.5">
                  <p className="font-medium text-pretty">{risk.title}</p>
                  <p className="text-xs text-pretty text-muted-foreground">
                    <span className={cn("font-medium", text)}>{word}</span>
                    {`, ${risk.owner}. ${risk.plan}.`}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`${risk.closed ? "Open again" : "Close"}: ${risk.title}`}
                  title={risk.closed ? "Open again" : "Close this risk"}
                  onClick={() => onClose(risk.id, !risk.closed)}
                  className="-mt-1 -mr-1.5 text-muted-foreground"
                >
                  {risk.closed ? <RotateCcwIcon /> : <CheckIcon />}
                </Button>
              </li>
            )
          })}
          {shown.length ? null : (
            <li className="py-10 text-center text-muted-foreground">
              {closed ? "No closed risks." : "No open risks here."}
            </li>
          )}
        </ul>
      </TraySheet>
      <TrayFooter>
        <Button
          variant="ghost"
          size="xs"
          className="-ml-2"
          onClick={() => setClosed(!closed)}
        >
          {closed
            ? "Back to open risks"
            : `Show ${risks.length - open.length} closed`}
        </Button>
        {spot && !closed ? (
          <Button variant="ghost" size="xs" onClick={() => setSpot(null)}>
            Show all open
          </Button>
        ) : null}
      </TrayFooter>
    </Tray>
  )
}
