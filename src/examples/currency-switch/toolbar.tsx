"use client";

import { CurrencyPrice, CurrencyProvider, CurrencyRate, CurrencySwitch } from "@/components/ui/currency-switch";

const currencies = [
  { code: "EUR", name: "Euros", rate: 1 },
  { code: "GBP", name: "Pounds", rate: 0.86 },
  { code: "PLN", name: "Zloty", rate: 4.31 },
];

export default function CurrencySwitchToolbar() {
  return (
    <CurrencyProvider currencies={currencies} defaultValue="GBP">
      <div className="w-full max-w-md">
        <p className="text-sm text-muted-foreground">Night train, Gent to Vienna</p>
        <p className="mt-1 text-4xl font-semibold tracking-tight">
          <CurrencyPrice amount={119.5} />
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          <CurrencyRate />
          <CurrencySwitch size="sm" />
        </div>
      </div>
    </CurrencyProvider>
  );
}
