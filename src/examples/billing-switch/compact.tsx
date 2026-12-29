"use client";

import * as React from "react";
import { BillingSwitch, billingSaving } from "@/components/ui/billing-switch";
import { NumberTicker } from "@/components/ui/number-ticker";

const plans = {
  Solo: [
    { value: "monthly", label: "Monthly", months: 1, price: 12 },
    { value: "yearly", label: "Yearly", months: 12, price: 108 },
  ],
  Crew: [
    { value: "monthly", label: "Monthly", months: 1, price: 32 },
    { value: "yearly", label: "Yearly", months: 12, price: 288 },
  ],
};

export default function BillingSwitchCompact() {
  const [value, setValue] = React.useState("monthly");

  return (
    <div className="grid w-full max-w-sm gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-heading font-semibold">Plans</h3>
        <BillingSwitch showMonths={false} periods={plans.Solo} value={value} onValueChange={setValue} className="w-60" />
      </div>
      <ul className="divide-y border-y text-sm">
        {Object.entries(plans).map(([name, periods]) => (
          <li key={name} className="flex items-baseline justify-between py-3">
            <span className="font-medium">{name}</span>
            <span className="flex items-baseline gap-1 text-muted-foreground">
              <NumberTicker
                value={billingSaving(periods, value).perMonth}
                format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
                className="text-lg font-semibold text-foreground"
              />
              a month
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
