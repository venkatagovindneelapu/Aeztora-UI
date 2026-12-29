"use client";

import { BulletChart } from "@/components/ui/bullet-chart";

// Pledges for a school roof, one row per class.
const classes = [
  { name: "Class 3A", value: 1840, target: 1500, ranges: [750, 2000] },
  { name: "Class 3B", value: 1210, target: 1500, ranges: [750, 2000] },
  { name: "Class 4A", value: 1500, target: 1500, ranges: [750, 2000] },
  { name: "Class 4B", value: 690, target: 1500, ranges: [750, 2000] },
];

export default function BulletChartTeam() {
  return (
    <BulletChart
      className="max-w-xl"
      label="Pledges per class for the new roof"
      data={classes}
      formatValue={(value) => `€${value.toLocaleString("en-US")}`}
      rangeLabels={["First half", "Second half"]}
      words={{ met: "Reached", missed: "Not yet", target: "Goal of each class" }}
    />
  );
}
