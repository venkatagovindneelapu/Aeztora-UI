"use client";

import { UnitInput, type Unit } from "@/components/ui/unit-input";

const units: Unit[] = [
  { id: "c", label: "°C", name: "degrees Celsius", step: 5 },
  { id: "f", label: "°F", name: "degrees Fahrenheit", step: 5, toBase: (f) => ((f - 32) * 5) / 9, fromBase: (c) => (c * 9) / 5 + 32 },
  { id: "gas", label: "Gas", name: "gas mark", step: 1, major: 1, toBase: (mark) => mark * 14 + 121, fromBase: (c) => (c - 121) / 14 },
];

const word = (c: number) => (c < 150 ? "Low and slow, for meringue" : c < 190 ? "Moderate, for cake" : c < 230 ? "Hot, for roast vegetables" : "Very hot, for bread and pizza");

export default function UnitInputTemperature() {
  return <UnitInput className="max-w-sm" label="Oven" units={units} defaultValue={230} min={135} max={250} note={word} />;
}
