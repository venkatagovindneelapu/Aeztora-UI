"use client";

import { Bar, CartesianGrid, ComposedChart, Line, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartFrame,
  ChartLegendList,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const rain = [
  { month: "Apr", measured: 44, average: 52 },
  { month: "May", measured: 71, average: 63 },
  { month: "Jun", measured: 58, average: 68 },
  { month: "Jul", measured: 92, average: 74 },
  { month: "Aug", measured: 83, average: 70 },
  { month: "Sep", measured: 49, average: 57 },
];

const config = {
  measured: { label: "This year", color: "var(--chart-1)" },
  average: { label: "30-year average", color: "var(--chart-2)" },
} satisfies ChartConfig;

export default function ChartMixed() {
  return (
    <ChartFrame
      label="Rain per month in millimetres"
      height={240}
      columns={["Month", "This year", "Average"]}
      rows={rain.map((row) => ({ name: row.month, values: [row.measured, row.average] }))}
      legend={<ChartLegendList config={config} />}
      className="max-w-xl"
    >
      <ChartContainer config={config} className="aspect-auto h-60 w-full">
        <ComposedChart accessibilityLayer data={rain} margin={{ top: 8 }} aria-label="Rain per month">
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis width="auto" tickLine={false} axisLine={false} tickMargin={8} unit=" mm" />
          <ChartTooltip content={<ChartTooltipContent valueFormatter={(value) => `${value} mm`} />} />
          <Bar dataKey="measured" fill="var(--color-measured)" maxBarSize={24} />
          <Line dataKey="average" stroke="var(--color-average)" strokeWidth={2} type="monotone" dot={false} />
        </ComposedChart>
      </ChartContainer>
    </ChartFrame>
  );
}
