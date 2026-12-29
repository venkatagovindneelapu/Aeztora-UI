"use client"

import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { panelStyle } from "./building-page"
import { pounds, unitsOf, type Building, type Repair, type Unit } from "./data"
import { groupOf } from "./nav"

type ListPageProps = {
  page: string
  buildings: Building[]
  repairs: Repair[]
  onOpen: (building: string) => void
  onToggleRepair: (id: number) => void
}

type Row = { key: string; building: Building; unit: string; main: string; detail: string; repair?: Repair }

const unitPages: Record<string, { match: (unit: Unit) => boolean; detail: (unit: Unit) => string; column: string }> = {
  leases: { match: (unit) => Boolean(unit.tenant), detail: (unit) => unit.until ?? "", column: "Ends" },
  leaving: { match: (unit) => unit.state === "notice", detail: (unit) => unit.until ?? "", column: "Moves out" },
  "rent-late": { match: (unit) => unit.state === "late", detail: (unit) => `${pounds(unit.rent)}, ${unit.overdue} days`, column: "Owed" },
  "rent-roll": { match: (unit) => Boolean(unit.tenant), detail: (unit) => pounds(unit.rent), column: "Monthly rent" },
}

/** Tenants, repairs and money are all the same list, read from the buildings in a different way. */
export function ListPage({
  page,
  buildings,
  repairs,
  onOpen,
  onToggleRepair,
}: ListPageProps) {
  const group = groupOf(page)
  const info = group?.pages.find((item) => item.id === page)
  const view = unitPages[page]

  const rows: Row[] = view
    ? buildings.flatMap((building) =>
        unitsOf(building)
          .filter(view.match)
          .map((unit) => ({
            key: `${building.id}-${unit.id}`,
            building,
            unit: unit.id,
            main: unit.tenant ?? "",
            detail: view.detail(unit),
          }))
      )
    : repairs
        .filter((repair) => repair.done === (page === "repairs-done"))
        .flatMap((repair) => {
          const building = buildings.find((item) => item.id === repair.building)
          return building
            ? [{ key: String(repair.id), building, unit: repair.unit, main: repair.title, detail: "", repair }]
            : []
        })

  return (
    <section className={cn(panelStyle, "flex-1 overflow-hidden")}>
      <header className="flex items-center gap-2 p-4 @2xl:px-6">
        <SidebarTrigger className="-ml-1.5" />
        <div>
          <h1 className="text-base font-semibold">{info?.title ?? info?.label}</h1>
          <p className="text-sm text-muted-foreground">
            {rows.length} across all buildings
          </p>
        </div>
      </header>
      <Table className="border-t">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="pl-4 @2xl:pl-6">{view ? "Tenant" : "Repair"}</TableHead>
            <TableHead>Unit</TableHead>
            <TableHead className="hidden @xl:table-cell">Building</TableHead>
            <TableHead className="pr-4 text-right @2xl:pr-6">{view?.column ?? "Status"}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.key} className="h-11">
              <TableCell className="pl-4 font-medium @2xl:pl-6">{row.main}</TableCell>
              <TableCell>{row.unit}</TableCell>
              <TableCell className="hidden @xl:table-cell">
                <Button variant="link" className="h-auto p-0 font-normal" onClick={() => onOpen(row.building.id)}>
                  {row.building.name}
                </Button>
              </TableCell>
              <TableCell className="pr-4 text-right @2xl:pr-6">
                {row.repair ? (
                  <Button variant="outline" size="sm" onClick={() => onToggleRepair(row.repair!.id)}>
                    {row.repair.done ? "Reopen" : "Mark finished"}
                  </Button>
                ) : (
                  row.detail
                )}
              </TableCell>
            </TableRow>
          ))}
          {rows.length === 0 && (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={4} className="h-32 text-center text-muted-foreground">
                Nothing here. That&apos;s good news.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </section>
  )
}
