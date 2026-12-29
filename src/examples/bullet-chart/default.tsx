"use client";

import { BulletChart } from "@/components/ui/bullet-chart";
import { Tray, TrayAction, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const week = [
  { name: "Covers", description: "guests a night", value: 142, target: 130, ranges: [80, 120, 170] },
  {
    name: "Bill per guest",
    description: "without wine",
    value: 46.5,
    target: 52,
    ranges: [35, 48, 65],
    formatValue: (value: number) => `$${value.toFixed(2)}`,
  },
  {
    name: "Food cost",
    description: "share of sales",
    value: 28.4,
    target: 30,
    ranges: [26, 32, 40],
    lowerIsBetter: true,
    formatValue: (value: number) => `${value.toFixed(1)}%`,
  },
  {
    name: "Table turn",
    description: "minutes at a table",
    value: 104,
    target: 95,
    ranges: [70, 100, 130],
    lowerIsBetter: true,
    formatValue: (value: number) => `${value} min`,
  },
];

export default function BulletChartDemo() {
  return (
    <Tray className="w-full max-w-2xl">
      <TrayHeader>
        <TrayTitle>Tern & Table, this week</TrayTitle>
        <TrayAction className="text-xs text-muted-foreground">7 nights</TrayAction>
      </TrayHeader>
      <TraySheet className="py-4">
        <BulletChart label="Restaurant numbers against their targets" data={week} rangeLabels={["Low", "Middle", "High"]} />
      </TraySheet>
    </Tray>
  );
}
