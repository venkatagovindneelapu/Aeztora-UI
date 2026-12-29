"use client"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { TableCell, TableRow } from "@/components/ui/table"

import { change, euro, type Cost, type Payer } from "./data"
import type { Row } from "./use-costs"

export function CostRow({ row, scale, onChange }: { row: Row; scale: { from: number; to: number }; onChange: (next: Partial<Cost>) => void }) {
  const over = row.actual - row.quoted
  const size = scale.to - scale.from
  const isPassedOn = over > 0 && row.payer === "customer"
  const [start, end] = isPassedOn ? [row.from - over, row.from] : [Math.min(row.from, row.to), Math.max(row.from, row.to)]

  return (
    <TableRow className="hover:bg-muted/30">
      <TableCell className="h-13 pl-4">
        <span className="block font-medium">{row.name}</span>
        <span className="block text-xs text-muted-foreground max-sm:max-w-36 max-sm:truncate">{row.note}</span>
      </TableCell>
      <TableCell numeric className="text-muted-foreground max-md:hidden">{euro(row.quoted)}</TableCell>
      <TableCell numeric>
        <Input
          type="number"
          min={0}
          step={5}
          aria-label={`Actual cost of ${row.name}, in euros`}
          value={row.actual}
          onChange={(event) => onChange({ actual: Math.max(0, Math.round(Number(event.target.value) || 0)) })}
          className="ml-auto w-20 [appearance:textfield] text-right tabular-nums [&::-webkit-inner-spin-button]:appearance-none"
        />
      </TableCell>
      <TableCell className="w-[34%] min-w-48 px-4 py-0 max-lg:hidden" aria-hidden>
        <div className="relative h-13 overflow-hidden">
          <i className="absolute inset-y-0 w-px bg-border" style={{ left: `${((row.from - scale.from) / size) * 100}%` }} />
          <span
            className={cn(
              "absolute inset-x-0 top-1/2 -mt-2 h-4 w-full origin-left transition-transform duration-400 ease-out motion-reduce:transition-none",
              isPassedOn ? "bg-muted-foreground/30" : over > 0 ? "bg-chart-4" : "bg-success"
            )}
            style={{ transform: `translateX(${((start - scale.from) / size) * 100}%) scaleX(${Math.max((end - start) / size, over ? 0.004 : 0)})` }}
          />
        </div>
      </TableCell>
      <TableCell numeric className={cn("max-sm:pr-4", isPassedOn ? "text-muted-foreground" : over > 0 ? "text-destructive" : over < 0 ? "text-success" : "text-muted-foreground")}>
        {over ? change(over) : "As quoted"}
        {over > 0 ? (
          <button type="button" onClick={() => onChange({ payer: isPassedOn ? "us" : "customer" })} className="ml-auto block h-8 rounded-sm text-xs text-foreground underline decoration-foreground/30 underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:hidden">
            {isPassedOn ? "They pay" : "We pay"}
          </button>
        ) : null}
      </TableCell>
      <TableCell className="w-44 pr-4 max-sm:hidden">
        {over > 0 ? (
          <SegmentedControl size="sm" fullWidth aria-label={`Who pays the extra ${row.name}`} value={row.payer} onValueChange={(value) => onChange({ payer: value as Payer })}>
            <SegmentedControlItem value="us">Us</SegmentedControlItem>
            <SegmentedControlItem value="customer">Customer</SegmentedControlItem>
          </SegmentedControl>
        ) : null}
      </TableCell>
    </TableRow>
  )
}
