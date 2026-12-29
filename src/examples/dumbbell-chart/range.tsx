"use client";

import { DumbbellChart } from "@/components/ui/dumbbell-chart";

// Lowest and highest temperature of a day in June.
const places = [
  { name: "Kitchen garden", from: 9, to: 27 },
  { name: "Under the oak", from: 11, to: 21 },
  { name: "Greenhouse", from: 14, to: 38 },
  { name: "Cellar", from: 11, to: 12 },
];

export default function DumbbellChartRange() {
  return (
    <DumbbellChart
      className="max-w-xl"
      label="Coldest and warmest moment of the day per place"
      data={places}
      fromLabel="Coldest"
      toLabel="Warmest"
      changeLabel="Between"
      color="var(--chart-2)"
      formatValue={(value) => `${value}°`}
    />
  );
}
