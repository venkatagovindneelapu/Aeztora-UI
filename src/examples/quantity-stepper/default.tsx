"use client";

import * as React from "react";
import { NumberTicker } from "@/components/ui/number-ticker";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { samplePhoto } from "@/lib/sample-photos";

const price = 14.5;

export default function QuantityStepperDemo() {
  const [bags, setBags] = React.useState(3);

  return (
    <div className="flex w-full max-w-sm gap-4">
      {/* Sample photo. Put your own in its place. */}
      <img src={samplePhoto("beans")} alt="A paper bag of coffee beans" className="size-28 shrink-0 object-cover ring-1 ring-foreground/10" />
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="font-heading font-medium">Quay No. 4 beans</p>
        <p className="text-sm text-muted-foreground">250 g bag, $14.50</p>
        <div className="mt-auto flex items-end justify-between gap-3">
          <QuantityStepper value={bags} onValueChange={setBags} max={48} label="Bags" />
          <NumberTicker value={bags * price} format={{ style: "currency", currency: "USD" }} className="text-xl font-semibold tracking-tight" />
        </div>
      </div>
    </div>
  );
}
