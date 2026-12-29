"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { samplePhoto } from "@/lib/sample-photos";

export default function QuantityStepperLimit() {
  const [inCart, setInCart] = React.useState(true);

  return (
    <div className="flex w-full max-w-sm items-center gap-4 rounded-xl border bg-card p-3 pb-7 shadow-raised">
      <img src={samplePhoto("candle")} alt="Four twisted red candles" className="size-16 shrink-0 object-cover ring-1 ring-foreground/10" />
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-medium">Twisted candles</p>
        <p className="text-muted-foreground">Pair, $18</p>
      </div>
      {inCart ? (
        <QuantityStepper defaultValue={5} max={6} maxNote="Only 6 pairs left" onRemove={() => setInCart(false)} label="Pairs" />
      ) : (
        <Button variant="outline" onClick={() => setInCart(true)}>
          Put back
        </Button>
      )}
    </div>
  );
}
