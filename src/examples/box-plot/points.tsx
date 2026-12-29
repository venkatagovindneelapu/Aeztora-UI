"use client";

import { BoxPlot } from "@/components/ui/box-plot";

// Reaction times of three driving simulators, in milliseconds.
const spread = (middle: number, width: number, count: number) =>
  Array.from({ length: count }, (_, i) => Math.round(middle + width * Math.sin(i * 2.4) * Math.abs(Math.cos(i * 1.7))));

const tests = [
  { name: "Clear road", values: [...spread(242, 58, 30), 402] },
  { name: "Heavy rain", values: spread(301, 84, 30) },
  { name: "On the phone", values: [...spread(388, 120, 30), 604] },
];

export default function BoxPlotPoints() {
  return (
    <BoxPlot
      className="max-w-xl"
      label="Reaction time in three situations"
      data={tests}
      showPoints
      rowHeight={56}
      color="var(--chart-5)"
      formatValue={(value) => `${Math.round(value)} ms`}
    />
  );
}
