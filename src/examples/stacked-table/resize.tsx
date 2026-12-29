"use client";

import * as React from "react";
import { Slider } from "@/components/ui/slider";
import { StackedTable, type StackedColumn } from "@/components/ui/stacked-table";

type Domain = { id: string; name: string; renews: string; price: string };

const domains: Domain[] = [
  { id: "1", name: "fernandfell.example", renews: "12 June", price: "€14.00" },
  { id: "2", name: "lowtide.example", renews: "3 August", price: "€22.00" },
  { id: "3", name: "millstone.example", renews: "19 October", price: "€14.00" },
];

const columns: StackedColumn<Domain>[] = [
  { id: "name", header: "Domain", place: "title", width: "minmax(0,1.6fr)", cell: (row) => <span className="block truncate font-medium">{row.name}</span> },
  { id: "renews", header: "Renews", width: "6.5rem", cell: (row) => row.renews },
  { id: "price", header: "A year", place: "corner", align: "end", width: "5.5rem", cell: (row) => row.price },
];

export default function StackedTableResize() {
  const [width, setWidth] = React.useState(72);

  return (
    <div className="grid w-full max-w-2xl gap-5">
      <div className="flex items-center gap-4 text-sm">
        <span className="shrink-0 text-muted-foreground">Width of the box</span>
        <Slider aria-label="Width of the box" min={60} max={100} value={width} onValueChange={(next) => setWidth(Number(next))} />
        <span className="w-10 shrink-0 text-right tabular-nums">{width}%</span>
      </div>
      <div className="mx-auto min-h-72 w-full" style={{ maxWidth: `${width}%` }}>
        <StackedTable label="Domains" columns={columns} rows={domains} />
      </div>
    </div>
  );
}
