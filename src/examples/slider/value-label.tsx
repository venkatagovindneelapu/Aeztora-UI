"use client";

import { Slider } from "@/components/ui/slider";

const dollars = (value: number) => `$${value.toLocaleString("en-US")}`;

export default function SliderValueLabel() {
  return (
    <Slider
      aria-label="Monthly budget"
      defaultValue={1200}
      min={200}
      max={3000}
      step={50}
      valueLabel="always"
      formatValue={dollars}
      marks={[
        { value: 200, label: dollars(200) },
        { value: 3000, label: dollars(3000) },
      ]}
      className="max-w-xs"
    />
  );
}
