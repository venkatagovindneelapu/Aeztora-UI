"use client";

import * as React from "react";
import { Slider } from "@/components/ui/slider";

const bands = ["60", "250", "1k", "4k", "16k"];

export default function SliderVertical() {
  const [levels, setLevels] = React.useState([4, 2, -1, 3, 5]);

  return (
    <div className="flex gap-6">
      {bands.map((band, i) => (
        <div key={band} className="grid justify-items-center gap-3 text-xs tabular-nums">
          <Slider
            orientation="vertical"
            aria-label={`${band} hertz`}
            value={levels[i]}
            onValueChange={(value) => setLevels(levels.map((level, j) => (j === i ? (value as number) : level)))}
            min={-12}
            max={12}
            valueLabel="active"
            formatValue={(value) => `${value > 0 ? "+" : ""}${value} dB`}
          />
          <span className="text-muted-foreground">{band}</span>
        </div>
      ))}
    </div>
  );
}
