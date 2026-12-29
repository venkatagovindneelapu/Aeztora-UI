"use client";

import * as React from "react";
import { PriceTag } from "@/components/ui/price-tag";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const packs: Record<string, { price: number; was?: number; kilos: number }> = {
  "250 g": { price: 14.5, kilos: 0.25 },
  "1 kg": { price: 46, was: 58, kilos: 1 },
  "3 kg": { price: 119.4, was: 174, kilos: 3 },
};

export default function PriceTagPack() {
  const [size, setSize] = React.useState("1 kg");
  const pack = packs[size];

  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <PriceTag size="xl" value={pack.price} was={pack.was} per={{ amount: pack.kilos, unit: "kg" }} saving="amount" className="min-h-27" />
      <ToggleGroup variant="outline" value={[size]} onValueChange={(next) => next[0] && setSize(next[0])} aria-label="Pack size">
        {Object.keys(packs).map((name) => (
          <ToggleGroupItem key={name} value={name}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
