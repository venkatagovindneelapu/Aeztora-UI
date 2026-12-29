"use client";

import * as React from "react";
import { RangeFilter, toBuckets } from "@/components/ui/range-filter";

/** Minutes of 240 trips: many short ones, a few long ones. */
const trips = Array.from({ length: 240 }, (_, i) => Math.round(8 - 16 * Math.log(1 - (i + 0.5) / 240)));

export default function RangeFilterFromList() {
  const [[shortest, longest], setLength] = React.useState<[number, number]>([10, 45]);
  const found = trips.filter((minutes) => minutes >= shortest && minutes <= longest).length;

  return (
    <div className="grid w-full max-w-xs gap-3 text-sm">
      <div className="flex justify-between">
        <span className="font-medium">Trip length</span>
        <span className="text-muted-foreground tabular-nums">
          {shortest} to {longest} min
        </span>
      </div>
      <RangeFilter
        inputs={false}
        buckets={toBuckets(trips, { min: 0, max: 90, bars: 30 })}
        max={90}
        value={[shortest, longest]}
        onValueChange={setLength}
        labels={["Shortest trip", "Longest trip"]}
      />
      <p className="text-muted-foreground">
        {found} of {trips.length} trips
      </p>
    </div>
  );
}
