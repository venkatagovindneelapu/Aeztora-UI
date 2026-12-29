"use client";

import * as React from "react";
import { GiftIcon, PercentIcon } from "lucide-react";
import { DeliveryGoal } from "@/components/ui/delivery-goal";
import { Slider } from "@/components/ui/slider";

export default function DeliveryGoalSteps() {
  const [total, setTotal] = React.useState(84);

  return (
    <div className="w-full max-w-lg">
      <DeliveryGoal
        value={total}
        goals={[
          { at: 50, name: "Free delivery" },
          { at: 100, name: "Free beans", icon: <GiftIcon /> },
          { at: 160, name: "10% off", icon: <PercentIcon /> },
        ]}
      />
      <div className="mt-6 flex items-center gap-4 border-t pt-4 text-sm">
        <span className="shrink-0 text-muted-foreground">Cart total</span>
        <Slider aria-label="Cart total" min={0} max={180} value={total} onValueChange={(next) => setTotal(Array.isArray(next) ? next[0] : next)} />
        <span className="w-10 text-right font-medium tabular-nums">${total}</span>
      </div>
    </div>
  );
}
