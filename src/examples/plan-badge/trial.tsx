"use client";

import * as React from "react";
import { PlanBadge } from "@/components/ui/plan-badge";
import { Slider } from "@/components/ui/slider";

export default function PlanBadgeTrial() {
  const [day, setDay] = React.useState(5);

  return (
    <div className="grid w-full max-w-xs gap-6">
      <div className="flex min-h-8 items-center justify-between gap-3">
        <span className="text-sm font-medium">Studio plan</span>
        <PlanBadge daysLeft={14 - day} trialDays={14}>
          Trial
        </PlanBadge>
      </div>
      <Slider
        aria-label="Day of the trial"
        value={day}
        onValueChange={(next) => setDay(next as number)}
        max={14}
        marks={[
          { value: 0, label: "Start" },
          { value: 11, label: "Day 11" },
          { value: 14, label: "End" },
        ]}
      />
    </div>
  );
}
