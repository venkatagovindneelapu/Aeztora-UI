"use client";

import * as React from "react";
import { NumberTicker } from "@/components/ui/number-ticker";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const revenue = {
  day: { total: 1284, note: "41 orders since midnight" },
  week: { total: 9730, note: "318 orders since Monday" },
  month: { total: 42618, note: "1,406 orders since 1 June" },
};
type Range = keyof typeof revenue;

export default function NumberTickerDemo() {
  const [range, setRange] = React.useState<Range>("week");

  return (
    <div className="w-full max-w-sm rounded-xl bg-card p-4 shadow-raised ring-1 ring-foreground/10">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">Revenue</p>
        <ToggleGroup
          variant="outline"
          size="sm"
          spacing={0}
          value={[range]}
          onValueChange={(next) => next[0] && setRange(next[0] as Range)}
          aria-label="Period"
        >
          <ToggleGroupItem value="day">Day</ToggleGroupItem>
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
          <ToggleGroupItem value="month">Month</ToggleGroupItem>
        </ToggleGroup>
      </div>
      <NumberTicker
        value={revenue[range].total}
        format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
        className="mt-3 text-4xl font-semibold tracking-tight"
      />
      <p className="mt-1 text-sm text-muted-foreground">{revenue[range].note}</p>
    </div>
  );
}
