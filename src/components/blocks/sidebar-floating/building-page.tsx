"use client"

import * as React from "react"

import { SidebarTrigger } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import {
  shortName,
  stateLabels,
  unitsOf,
  type Building,
  type Repair,
  type Unit,
  type UnitState,
} from "./data"
import { UnitPanel } from "./unit-panel"

type BuildingPageProps = {
  building: Building
  repairs: Repair[]
  onUpdate: (id: string, change: Partial<Unit>) => void
  onAddRepair: (unit: string, title: string) => void
}

export const panelStyle =
  "rounded-xl bg-card text-card-foreground shadow-raised ring-1 ring-foreground/10"

const filters: UnitState[] = ["late", "notice", "vacant"]

export function BuildingPage({
  building,
  repairs,
  onUpdate,
  onAddRepair,
}: BuildingPageProps) {
  const units = unitsOf(building)
  const [filter, setFilter] = React.useState<UnitState | null>(null)
  const [unitId, setUnitId] = React.useState(
    (units.find((unit) => unit.state === "late") ?? units[0]).id
  )
  const unit = units.find((item) => item.id === unitId) ?? units[0]
  const taken = units.filter((item) => item.tenant).length

  return (
    <div className="grid flex-1 gap-2 @4xl:grid-cols-[minmax(0,1fr)_20rem]">
      <section className={cn(panelStyle, "flex flex-col")}>
        <header className="flex items-center gap-2 p-4 pb-0 @2xl:px-6">
          <SidebarTrigger className="-ml-1.5" />
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold">{building.name}</h1>
            <p className="truncate text-sm text-muted-foreground">
              {building.address}
            </p>
          </div>
          <p className="ml-auto shrink-0 self-start text-sm leading-6 text-muted-foreground">
            <span className="font-medium text-foreground">{taken}</span> of{" "}
            {units.length} let
          </p>
        </header>

        <div
          role="group"
          aria-label="Point out units"
          className="mt-4 flex flex-wrap gap-1.5 px-4 @2xl:px-6"
        >
          {filters.map((state) => {
            const count = units.filter((item) => item.state === state).length
            const on = filter === state
            return (
              <button
                key={state}
                type="button"
                aria-pressed={on}
                disabled={count === 0}
                onClick={() => setFilter(on ? null : state)}
                className="flex h-7 items-center gap-1.5 rounded-lg border px-2 text-[0.8rem] outline-none hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50 aria-pressed:border-foreground/40 aria-pressed:bg-muted"
              >
                <StateDot state={state} />
                {stateLabels[state]}
                <span className="text-muted-foreground">{count}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-6 px-4 pb-6 @2xl:px-6">
          {/* The building from the street: one row per floor, each unit as wide as it is large. */}
          <div className="ml-6 h-2 rounded-t-md border border-b-0 bg-muted" aria-hidden="true" />
          {building.floors.map((floor) => (
            <div key={floor.label} className="flex">
              <span className="flex w-6 shrink-0 items-center text-xs text-muted-foreground">
                <span className="sr-only">Floor </span>
                {floor.label}
              </span>
              <ul className="grid flex-1 grid-cols-12 gap-1.5 border-x border-t bg-muted/60 p-1.5">
                {floor.units.map((item) => (
                  <li key={item.id} style={{ gridColumn: `span ${item.span}` }}>
                    <UnitCell
                      unit={item}
                      selected={item.id === unit.id}
                      dimmed={filter !== null && item.state !== filter}
                      onSelect={() => setUnitId(item.id)}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="ml-6 flex gap-1.5 border-x border-t bg-muted/60 p-1.5 pb-0">
            {building.ground.map((room, index) => (
              <span
                key={room}
                className={cn(
                  "flex h-14 min-w-0 items-end @2xl:h-17 rounded-t-md border border-b-0 bg-card px-2.5 pb-2 text-xs text-muted-foreground",
                  index === building.ground.length - 1 ? "flex-[2]" : "flex-1"
                )}
              >
                <span className="truncate">{room}</span>
              </span>
            ))}
          </div>
          <div aria-hidden="true" className="h-0.5 rounded-xs bg-foreground/80" />
        </div>
      </section>

      <UnitPanel
        key={unit.id}
        unit={unit}
        repairs={repairs.filter((repair) => repair.unit === unit.id && !repair.done)}
        onUpdate={(change) => onUpdate(unit.id, change)}
        onAddRepair={(title) => onAddRepair(unit.id, title)}
      />
    </div>
  )
}

export function StateDot({ state }: { state: UnitState }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "size-2 shrink-0 rounded-full",
        state === "let" && "bg-muted-foreground/50",
        state === "late" && "bg-destructive",
        state === "notice" && "bg-warning",
        state === "vacant" && "border-[1.5px] border-muted-foreground"
      )}
    />
  )
}

function UnitCell({
  unit,
  selected,
  dimmed,
  onSelect,
}: {
  unit: Unit
  selected: boolean
  dimmed: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`${unit.id}, ${stateLabels[unit.state]}${unit.tenant ? `, ${unit.tenant}` : ""}`}
      onClick={onSelect}
      className={cn(
        "block h-14 w-full rounded-md @2xl:h-17 border px-2.5 text-left transition-[opacity,box-shadow] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        unit.state === "vacant"
          ? "border-dashed border-input bg-transparent"
          : "bg-card shadow-control",
        selected
          ? "border-solid border-brand ring-1 ring-brand"
          : "hover:border-foreground/30",
        dimmed && "opacity-35"
      )}
    >
      <span className="flex items-center justify-between gap-1 text-sm font-medium">
        <span className="truncate">{unit.id}</span>
        {unit.state !== "let" && <StateDot state={unit.state} />}
      </span>
      <span className="hidden truncate text-xs text-muted-foreground @2xl:block">
        {unit.tenant ? shortName(unit.tenant) : unit.listed ? "Listed" : "Empty"}
      </span>
    </button>
  )
}
