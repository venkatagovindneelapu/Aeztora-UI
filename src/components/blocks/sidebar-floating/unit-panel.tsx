"use client"

import * as React from "react"
import { CheckIcon, WrenchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { panelStyle, StateDot } from "./building-page"
import { pounds, stateLabels, type Repair, type Unit } from "./data"

type UnitPanelProps = {
  unit: Unit
  repairs: Repair[]
  onUpdate: (change: Partial<Unit>) => void
  onAddRepair: (title: string) => void
}

export function UnitPanel({ unit, repairs, onUpdate, onAddRepair }: UnitPanelProps) {
  const facts: [string, string][] = [
    ["Rent", `${pounds(unit.rent)} a month`],
    ["Size", `${unit.beds} ${unit.beds === 1 ? "bedroom" : "bedrooms"}`],
    ...(unit.until
      ? [[unit.state === "notice" ? "Moves out" : "Lease ends", unit.until] as [string, string]]
      : []),
  ]

  return (
    <aside aria-label={`Unit ${unit.id}`} className={cn(panelStyle, "flex flex-col text-sm")}>
      <header className="p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold">{unit.id}</h2>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <StateDot state={unit.state} />
            {stateLabels[unit.state]}
            {unit.overdue ? ` by ${unit.overdue} days` : ""}
          </span>
        </div>
        <p className="mt-0.5 text-muted-foreground">
          {unit.tenant ?? (unit.listed ? "Listed, waiting for viewings" : "Nobody lives here")}
        </p>
        <StateAction unit={unit} onUpdate={onUpdate} />
      </header>

      <dl className="border-t px-4 py-1">
        {facts.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 border-b py-2.5 last:border-b-0">
            <dt className="text-muted-foreground">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <section className="border-t p-4">
        <h3 className="font-medium">Repairs</h3>
        {repairs.length > 0 ? (
          <ul className="mt-2 grid gap-2">
            {repairs.map((repair) => (
              <li key={repair.id} className="flex items-start gap-2">
                <WrenchIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                {repair.title}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-1 text-muted-foreground">Nothing open for this unit.</p>
        )}
        <RepairForm onAdd={onAddRepair} />
      </section>
    </aside>
  )
}

/** The one thing to do next, which depends on the state of the unit. */
function StateAction({ unit, onUpdate }: { unit: Unit; onUpdate: UnitPanelProps["onUpdate"] }) {
  if (unit.state === "late")
    return (
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button onClick={() => onUpdate({ state: "let", overdue: undefined, reminded: false })}>
          Mark as paid
        </Button>
        <Button
          variant="outline"
          disabled={unit.reminded}
          onClick={() => onUpdate({ reminded: true })}
        >
          {unit.reminded && <CheckIcon data-icon="inline-start" />}
          {unit.reminded ? "Reminded" : "Send reminder"}
        </Button>
      </div>
    )
  if (unit.state === "let") return null
  return (
    <Button
      variant="outline"
      className="mt-4 w-full"
      onClick={() => onUpdate({ listed: !unit.listed })}
    >
      {unit.listed ? "Take the listing down" : "List it for rent"}
    </Button>
  )
}

function RepairForm({ onAdd }: { onAdd: (title: string) => void }) {
  const [title, setTitle] = React.useState("")
  const [tried, setTried] = React.useState(false)
  const missing = tried && title.trim().length < 3
  const id = React.useId()

  return (
    <form
      noValidate
      className="mt-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (title.trim().length < 3) return setTried(true)
        onAdd(title.trim())
        setTitle("")
        setTried(false)
      }}
    >
      <Field data-invalid={missing || undefined}>
        <FieldLabel htmlFor={id}>What needs fixing?</FieldLabel>
        <div className="flex gap-2">
          <Input
            id={id}
            value={title}
            placeholder="Kitchen light flickers"
            aria-invalid={missing || undefined}
            aria-describedby={missing ? `${id}-error` : undefined}
            onChange={(event) => setTitle(event.target.value)}
          />
          <Button type="submit" variant="outline" className="text-foreground">
            Add
          </Button>
        </div>
        {missing && (
          <FieldError id={`${id}-error`}>Say what is broken in a few words.</FieldError>
        )}
      </Field>
    </form>
  )
}
