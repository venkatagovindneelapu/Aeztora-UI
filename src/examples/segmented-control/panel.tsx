"use client";

import * as React from "react";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";
import { Tray, TrayAction, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const ranges = {
  "7d": { total: "$18,240", change: "+12.4%", bars: [38, 52, 44, 61, 57, 78, 92] },
  "30d": { total: "$74,905", change: "+8.1%", bars: [48, 40, 55, 62, 51, 70, 66, 74, 82, 77, 88, 96] },
  "12m": { total: "$861,320", change: "+31.0%", bars: [22, 28, 31, 36, 34, 45, 52, 58, 63, 74, 81, 94] },
};

export default function SegmentedControlPanel() {
  const [range, setRange] = React.useState<keyof typeof ranges>("30d");
  const { total, change, bars } = ranges[range];

  return (
    <Tray className="w-full max-w-md">
      <TrayHeader>
        <TrayTitle>Revenue</TrayTitle>
        <TrayAction className="-mr-2">
          <SegmentedControl size="sm" value={range} onValueChange={setRange} aria-label="Range" className="bg-foreground/5">
            {Object.keys(ranges).map((name) => (
              <SegmentedControlItem key={name} value={name}>
                {name}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </TrayAction>
      </TrayHeader>
      <TraySheet>
        <p className="flex items-baseline gap-2">
          <span className="text-3xl font-semibold tracking-tight tabular-nums">{total}</span>
          <span className="text-success tabular-nums">{change}</span>
        </p>
        <div aria-hidden className="mt-4 flex h-28 items-end gap-1.5 border-b">
          {bars.map((height, index) => (
            <span
              key={index}
              style={{ height: `${height}%` }}
              className="flex-1 rounded-t-sm bg-foreground/12 transition-[height] duration-300 last:bg-foreground motion-reduce:transition-none"
            />
          ))}
        </div>
      </TraySheet>
    </Tray>
  );
}
