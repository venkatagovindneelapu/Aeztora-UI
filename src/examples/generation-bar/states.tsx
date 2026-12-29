"use client";

import * as React from "react";
import { GenerationBar, type GenerationState } from "@/components/ui/generation-bar";

const start: { state: GenerationState; count: number }[] = [
  { state: "writing", count: 86 },
  { state: "stopped", count: 212 },
  { state: "limit", count: 1480 },
  { state: "failed", count: 57 },
];

export default function GenerationBarStates() {
  const [bars, setBars] = React.useState(start);
  const set = (index: number, change: Partial<(typeof start)[number]>) => setBars(bars.map((bar, at) => (at === index ? { ...bar, ...change } : bar)));

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      {bars.map((bar, index) => (
        <GenerationBar
          key={index}
          {...bar}
          onStop={() => set(index, { state: "stopped" })}
          onContinue={() => set(index, { state: "writing" })}
          onRestart={() => set(index, { state: "writing", count: 0 })}
        />
      ))}
    </div>
  );
}
