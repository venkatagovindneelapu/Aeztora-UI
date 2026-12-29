"use client";

import * as React from "react";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";
import { UnitInput, type Unit } from "@/components/ui/unit-input";

const cm: Unit = { id: "cm", label: "cm", name: "centimetres" };
const inch: Unit = { id: "in", label: "in", name: "inches", factor: 2.54, step: 0.5, decimals: 1 };

export default function UnitInputPlain() {
  const [unit, setUnit] = React.useState("cm");
  const [size, setSize] = React.useState({ length: 60, width: 40, height: 30 });
  const units = [unit === "cm" ? cm : inch];
  const litres = Math.round((size.length * size.width * size.height) / 1000);

  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-heading font-medium">Size of the parcel</h3>
        <SegmentedControl size="sm" value={unit} onValueChange={(next) => setUnit(String(next))} aria-label="Unit">
          <SegmentedControlItem value="cm">cm</SegmentedControlItem>
          <SegmentedControlItem value="in">in</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <UnitInput ruler={false} label="Length" units={units} value={size.length} onValueChange={(length) => setSize({ ...size, length })} min={1} max={120} />
        <UnitInput ruler={false} label="Width" units={units} value={size.width} onValueChange={(width) => setSize({ ...size, width })} min={1} max={80} />
        <UnitInput ruler={false} label="Height" units={units} value={size.height} onValueChange={(height) => setSize({ ...size, height })} min={1} max={80} />
      </div>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        <span className="font-medium text-foreground tabular-nums">{litres} litres.</span> {litres > 100 ? "This goes with the freight service." : "This fits the parcel shop."}
      </p>
    </div>
  );
}
