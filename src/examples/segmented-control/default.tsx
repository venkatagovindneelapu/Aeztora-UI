"use client";

import * as React from "react";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";

const visitors: Record<string, string> = {
  day: "1,284",
  week: "9,402",
  month: "38,116",
  year: "412,870",
};

export default function SegmentedControlDemo() {
  const [range, setRange] = React.useState("week");

  return (
    <div className="flex flex-col items-center gap-4">
      <SegmentedControl value={range} onValueChange={setRange} aria-label="Time range">
        <SegmentedControlItem value="day">Day</SegmentedControlItem>
        <SegmentedControlItem value="week">Week</SegmentedControlItem>
        <SegmentedControlItem value="month">Month</SegmentedControlItem>
        <SegmentedControlItem value="year">Year</SegmentedControlItem>
      </SegmentedControl>
      <p className="text-sm text-muted-foreground">
        <span className="font-medium text-foreground tabular-nums">{visitors[range]}</span> visitors this {range}
      </p>
    </div>
  );
}
