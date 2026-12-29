"use client";

import { UserIcon } from "lucide-react";
import { WaffleChart } from "@/components/ui/waffle-chart";

export default function WaffleChartPeople() {
  return (
    <WaffleChart
      className="max-w-lg"
      label="How forty neighbours want to meet"
      icon={UserIcon}
      rows={5}
      columns={8}
      defaultSelected="In the garden"
      data={[
        { name: "In the garden", value: 19 },
        { name: "At the café", value: 13, color: "var(--chart-3)" },
        { name: "Online", value: 8, color: "var(--chart-5)" },
      ]}
      footer="Every figure is one neighbour"
    />
  );
}
