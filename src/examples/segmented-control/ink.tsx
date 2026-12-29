"use client";

import * as React from "react";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";

const prices = { monthly: "$24", yearly: "$19" };

export default function SegmentedControlInk() {
  const [billing, setBilling] = React.useState<keyof typeof prices>("yearly");

  return (
    <div className="flex w-full max-w-64 flex-col gap-4 rounded-xl bg-card p-4 shadow-raised ring-1 ring-foreground/10">
      <SegmentedControl variant="ink" fullWidth value={billing} onValueChange={setBilling} aria-label="Billing period">
        <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
        <SegmentedControlItem value="yearly">
          Yearly
          <span className="text-xs font-normal opacity-70">-20%</span>
        </SegmentedControlItem>
      </SegmentedControl>
      <div>
        <p className="font-mono text-[0.6875rem] tracking-widest text-muted-foreground uppercase">Team plan</p>
        <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">
          {prices[billing]}
          <span className="ml-1 text-sm font-normal tracking-normal text-muted-foreground">per seat, each month</span>
        </p>
      </div>
    </div>
  );
}
