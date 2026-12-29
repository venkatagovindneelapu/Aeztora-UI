"use client";

import { UnitInput, type Unit } from "@/components/ui/unit-input";

const units: Unit[] = [
  { id: "cm", label: "cm", name: "centimetres", step: 1 },
  { id: "in", label: "in", name: "inches", factor: 2.54, step: 0.5, major: 8, decimals: 1 },
];

function inFeet(cm: number) {
  const inches = Math.round(cm / 2.54);
  return `${Math.floor(inches / 12)} ft ${inches % 12} in`;
}

export default function UnitInputDemo() {
  return (
    <UnitInput
      className="max-w-sm"
      label="Your height"
      units={units}
      defaultValue={178}
      min={90}
      max={230}
      note={(cm) => `${inFeet(cm)}. A frame of ${Math.round(cm * 0.323)} cm will fit you.`}
    />
  );
}
