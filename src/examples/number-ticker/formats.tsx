"use client";

import * as React from "react";
import { RefreshCwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NumberTicker } from "@/components/ui/number-ticker";

const readings = [
  { price: 1249.5, rate: 0.128, users: 12400, change: 3.2 },
  { price: 989.99, rate: 0.094, users: 8900, change: -1.7 },
  { price: 2310.25, rate: 0.217, users: 104300, change: 12.4 },
];

export default function NumberTickerFormats() {
  const [step, setStep] = React.useState(0);
  const { price, rate, users, change } = readings[step % readings.length];

  const rows = [
    { label: "Currency", value: price, format: { style: "currency", currency: "EUR" } },
    { label: "Percent", value: rate, format: { style: "percent", minimumFractionDigits: 1 } },
    { label: "Compact", value: users, format: { notation: "compact", maximumFractionDigits: 1 } },
    { label: "Signed", value: change, format: { signDisplay: "always", minimumFractionDigits: 1 } },
  ] satisfies { label: string; value: number; format: Intl.NumberFormatOptions }[];

  return (
    <div className="flex w-full max-w-xs flex-col gap-4 text-sm">
      <dl className="divide-y">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between py-2">
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="font-medium">
              <NumberTicker value={row.value} format={row.format} />
            </dd>
          </div>
        ))}
      </dl>
      <Button variant="outline" onClick={() => setStep(step + 1)}>
        <RefreshCwIcon data-icon="inline-start" />
        New numbers
      </Button>
    </div>
  );
}
