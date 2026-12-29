"use client";

import * as React from "react";
import { DumbbellChart } from "@/components/ui/dumbbell-chart";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Tray, TrayAction, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

// Share of trips made by bike, in percent.
const towns = [
  { name: "Marlow Bay", from: 11, to: 19 },
  { name: "Easterholt", from: 24, to: 31 },
  { name: "Fenwick", from: 8, to: 22 },
  { name: "Old Harbour", from: 17, to: 15 },
  { name: "Brackley Hill", from: 6, to: 9 },
];

export default function DumbbellChartDemo() {
  const [sort, setSort] = React.useState<"change" | "to" | "none">("change");

  return (
    <Tray className="w-full max-w-2xl">
      <TrayHeader>
        <TrayTitle>Trips by bike</TrayTitle>
        <TrayAction>
          <NativeSelect
            size="sm"
            aria-label="Order of the towns"
            value={sort}
            onChange={(event) => setSort(event.target.value as typeof sort)}
          >
            <NativeSelectOption value="change">Largest change</NativeSelectOption>
            <NativeSelectOption value="to">Most in 2026</NativeSelectOption>
            <NativeSelectOption value="none">As surveyed</NativeSelectOption>
          </NativeSelect>
        </TrayAction>
      </TrayHeader>
      <TraySheet>
        <DumbbellChart
          label="Share of trips by bike, 2022 and 2026"
          data={towns}
          sort={sort}
          fromLabel="2022"
          toLabel="2026"
          formatValue={(value) => `${value}%`}
          formatChange={(value) => `${value} pts`}
        />
      </TraySheet>
    </Tray>
  );
}
