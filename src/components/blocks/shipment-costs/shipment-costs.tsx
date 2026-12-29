"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table"

import { CostRow } from "./cost-row"
import { change, euro } from "./data"
import { useCosts } from "./use-costs"

export function ShipmentCosts() {
  const costs = useCosts()
  const share = costs.invoice ? (costs.left / costs.invoice) * 100 : 0
  const lost = costs.left - costs.planned

  return (
    <section aria-labelledby="shipment-costs-title" className="@container mx-auto w-full max-w-360 px-4 py-4 sm:px-6">
      <div className="overflow-hidden rounded-lg bg-card ring-1 ring-foreground/10">
        <div className="grid grid-cols-2 gap-px border-b bg-border @xl:grid-cols-3 @3xl:grid-cols-[1fr_auto_auto_auto]">
          <div className="col-span-full flex items-center justify-between gap-3 bg-card px-4 py-3 @3xl:col-span-1">
            <div>
              <h2 id="shipment-costs-title" className="font-heading font-semibold tracking-tight">Costs</h2>
              <p className="text-sm text-muted-foreground">Change an amount or who pays it.</p>
            </div>
            {costs.isChanged ? <Button variant="ghost" size="sm" onClick={costs.reset}>Put back</Button> : null}
          </div>
          <Figure label="On the invoice" note={costs.charged ? `${euro(costs.charged)} charged on top` : "As quoted"}>{euro(costs.invoice)}</Figure>
          <Figure label="Costs" note={`${change(costs.actual - costs.quoted)} on the quote`}>{euro(costs.actual)}</Figure>
          <div className="bg-card px-4 py-3 @max-xl:col-span-2 @3xl:min-w-52" aria-live="polite">
            <p className="text-xs text-muted-foreground">Left over</p>
            <p className={cn("mt-1 font-heading text-3xl leading-none font-semibold tracking-tight tabular-nums", costs.left < 0 && "text-destructive")}>
              <NumberTicker value={costs.left} format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }} />
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground tabular-nums">{share.toFixed(1)}% of the invoice, {change(lost)} on the plan</p>
          </div>
        </div>

        <Table density="compact">
          <TableHeader>
            <TableRow className="text-xs hover:bg-transparent [&>th]:text-muted-foreground">
              <TableHead className="pl-4">Cost</TableHead>
              <TableHead numeric className="max-md:hidden">Quoted</TableHead>
              <TableHead numeric>Actual</TableHead>
              <TableHead className="px-4 max-lg:hidden">
                <span className="flex justify-between gap-2 font-normal tabular-nums"><span>What is left over</span><span>Planned {euro(costs.planned)}</span></span>
              </TableHead>
              <TableHead numeric className="max-sm:pr-4">Extra</TableHead>
              <TableHead className="max-sm:hidden">Who pays it</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {costs.rows.map((row) => <CostRow key={row.id} row={row} scale={costs.scale} onChange={(next) => costs.change(row.id, next)} />)}
          </TableBody>
          <TableFooter className="bg-muted/40">
            <TableRow className="hover:bg-transparent">
              <TableCell className="h-10 pl-4">Total</TableCell>
              <TableCell numeric className="max-md:hidden">{euro(costs.quoted)}</TableCell>
              <TableCell numeric className="pr-[1.2rem]">{euro(costs.actual)}</TableCell>
              <TableCell className="px-4 max-lg:hidden">
                <span className="relative block h-5">
                  <span className="absolute -translate-x-1/2 whitespace-nowrap tabular-nums" style={{ left: `${Math.min(92, Math.max(8, ((costs.left - costs.scale.from) / (costs.scale.to - costs.scale.from)) * 100))}%` }}>{euro(costs.left)}</span>
                </span>
              </TableCell>
              <TableCell numeric className="max-sm:pr-4">{change(costs.actual - costs.quoted)}</TableCell>
              <TableCell className="max-sm:hidden" />
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    </section>
  )
}

function Figure({ label, note, children }: { label: string; note: string; children: React.ReactNode }) {
  return (
    <div className="bg-card px-4 py-3 @3xl:min-w-44">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-heading text-xl leading-7 font-semibold tracking-tight tabular-nums">{children}</p>
      <p className="mt-1 text-xs text-muted-foreground tabular-nums">{note}</p>
    </div>
  )
}
