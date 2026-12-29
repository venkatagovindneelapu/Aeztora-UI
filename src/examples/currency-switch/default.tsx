"use client";

import { CurrencyPrice, CurrencyProvider, CurrencyRate, CurrencySwitch } from "@/components/ui/currency-switch";

// Sample rates. Put your own in their place.
const currencies = [
  { code: "USD", name: "US dollars", rate: 1 },
  { code: "EUR", name: "Euros", rate: 0.92 },
  { code: "GBP", name: "Pounds", rate: 0.79 },
  { code: "JPY", name: "Yen", rate: 151 },
  { code: "INR", name: "Rupees", rate: 83.5 },
];

const plans = [
  { name: "Solo", amount: 9 },
  { name: "Studio", amount: 24 },
  { name: "Company", amount: 79 },
];

export default function CurrencySwitchDemo() {
  return (
    <CurrencyProvider currencies={currencies} defaultValue="EUR">
      <div className="grid w-full max-w-sm gap-4">
        <CurrencySwitch className="w-full" />
        <dl className="divide-y border-y text-sm">
          {plans.map((plan) => (
            <div key={plan.name} className="flex items-baseline justify-between py-2">
              <dt className="font-medium">{plan.name}</dt>
              <dd className="flex items-baseline gap-1.5 text-muted-foreground">
                <CurrencyPrice amount={plan.amount} round={1} className="text-xl font-semibold tracking-tight text-foreground" />
                a month
              </dd>
            </div>
          ))}
        </dl>
        <CurrencyRate>, rounded up</CurrencyRate>
      </div>
    </CurrencyProvider>
  );
}
