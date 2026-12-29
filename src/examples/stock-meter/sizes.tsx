"use client";

import * as React from "react";
import { StockMeter } from "@/components/ui/stock-meter";
import { cn } from "@/lib/utils";

const sizes = [
  { name: "S", detail: "Chest 88 to 94 cm", left: 14, total: 20 },
  { name: "M", detail: "Chest 95 to 101 cm", left: 3, total: 40 },
  { name: "L", detail: "Chest 102 to 108 cm", left: 1, total: 40 },
  { name: "XL", detail: "Chest 109 to 116 cm", left: 0, total: 20 },
];

export default function StockMeterSizes() {
  const [size, setSize] = React.useState("M");

  return (
    <div role="radiogroup" aria-label="Size" className="w-full max-w-sm divide-y border bg-card shadow-raised">
      {sizes.map((item) => (
        <label
          key={item.name}
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 text-sm transition-colors hover:bg-muted/60 has-checked:bg-muted has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
            !item.left && "text-muted-foreground"
          )}
        >
          <input type="radio" name="stock-size" className="sr-only" value={item.name} checked={size === item.name} disabled={!item.left} onChange={() => setSize(item.name)} />
          <span className="w-6 font-semibold">{item.name}</span>
          <span className="hidden text-xs text-muted-foreground sm:block">{item.detail}</span>
          <StockMeter variant="inline" left={item.left} total={item.total} className="ml-auto w-38" />
        </label>
      ))}
    </div>
  );
}
