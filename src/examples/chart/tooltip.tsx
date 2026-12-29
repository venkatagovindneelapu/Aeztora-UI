"use client";

import { Line, LineChart, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

const revenue = [
  { day: "Monday", shop: 1840, online: 3120 },
  { day: "Tuesday", shop: 1690, online: 3480 },
  { day: "Wednesday", shop: 2210, online: 3365 },
];

const config = {
  shop: { label: "In the shop", color: "var(--chart-1)" },
  online: { label: "Online", color: "var(--chart-2)" },
} satisfies ChartConfig;

const looks = {
  "Dot, with a total": <ChartTooltipContent showTotal valueFormatter={(value) => `$${value.toLocaleString("en-US")}`} />,
  Line: <ChartTooltipContent indicator="line" />,
  "Dashed, no heading": <ChartTooltipContent indicator="dashed" hideLabel />,
};

export default function ChartTooltipLooks() {
  return (
    <div className="grid w-full max-w-xl gap-6 sm:grid-cols-3">
      {Object.entries(looks).map(([name, content]) => (
        <div key={name} className="grid gap-2 text-center text-xs text-muted-foreground">
          <ChartContainer config={config} className="aspect-auto h-44 w-full">
            <LineChart data={revenue} aria-label={name}>
              <ChartTooltip defaultIndex={1} content={content} position={{ x: 4, y: 64 }} />
              <XAxis dataKey="day" hide />
              <YAxis domain={[-4000, 3600]} hide />
              <Line dataKey="shop" stroke="var(--color-shop)" strokeWidth={2} dot={false} />
              <Line dataKey="online" stroke="var(--color-online)" strokeWidth={2} dot={false} />
            </LineChart>
          </ChartContainer>
          {name}
        </div>
      ))}
    </div>
  );
}
