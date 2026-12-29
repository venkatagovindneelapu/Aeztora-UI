"use client";

import * as React from "react";
import { BillingSwitch, billingSaving } from "@/components/ui/billing-switch";
import { NumberTicker } from "@/components/ui/number-ticker";

const periods = [
  { value: "monthly", label: "Monthly", months: 1, price: 24 },
  { value: "yearly", label: "Yearly", months: 12, price: 240 },
];

export default function BillingSwitchDemo() {
  const [value, setValue] = React.useState("yearly");
  const { perMonth, period } = billingSaving(periods, value);

  return (
    <div className="grid w-full max-w-sm gap-5 rounded-xl bg-card p-5 shadow-raised ring-1 ring-foreground/10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium">Fieldnote Studio</p>
          <NumberTicker
            value={perMonth}
            format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
            className="mt-1 text-5xl font-semibold tracking-tight"
          />
        </div>
        <p className="pb-1.5 text-right text-xs text-muted-foreground">
          a month
          <br />
          {period.months === 1 ? "billed every month" : "billed $240 a year"}
        </p>
      </div>
      <BillingSwitch periods={periods} value={value} onValueChange={setValue} />
    </div>
  );
}
