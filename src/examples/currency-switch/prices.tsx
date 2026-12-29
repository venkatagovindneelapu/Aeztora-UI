"use client";

import { CurrencyPrice, CurrencyProvider, CurrencySwitch } from "@/components/ui/currency-switch";
import { samplePhoto } from "@/lib/sample-photos";

const currencies = [
  { code: "USD", name: "US dollars", rate: 1 },
  { code: "CAD", name: "Canadian dollars", rate: 1.36 },
  { code: "SEK", name: "Swedish kronor", rate: 10.4 },
  { code: "CHF", name: "Swiss francs", rate: 0.9 },
];

export default function CurrencySwitchPrices() {
  return (
    <CurrencyProvider currencies={currencies}>
      <div className="@container w-full max-w-md">
      <div className="grid overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10 @sm:grid-cols-[10rem_1fr]">
        {/* Sample photo. Put your own in its place. */}
        <img src={samplePhoto("kettle")} alt="A steel kettle" className="h-36 w-full object-cover @sm:h-full" />
        <div className="grid min-w-0 content-between gap-5 p-4">
          <div>
            <p className="text-sm font-medium">Pour-over kettle, 0.9 litres</p>
            <CurrencyPrice
              amount={89}
              prices={{ CAD: 119, SEK: 949, CHF: 85 }}
              className="mt-1 text-3xl font-semibold tracking-tight"
            />
            <p className="mt-1 text-xs text-muted-foreground">Taxes and duties are in the price.</p>
          </div>
          <CurrencySwitch size="sm" className="w-full" />
        </div>
      </div>
      </div>
    </CurrencyProvider>
  );
}
