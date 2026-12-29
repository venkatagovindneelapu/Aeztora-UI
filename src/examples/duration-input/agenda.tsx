"use client";

import * as React from "react";
import { DurationInput, formatDuration } from "@/components/ui/duration-input";
import { Tray, TrayAction, TrayFooter, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const start = 9 * 60 + 30;
const clock = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;

export default function DurationInputAgenda() {
  const [items, setItems] = React.useState([
    { name: "Last month in numbers", minutes: 15 },
    { name: "What the harbour asked for", minutes: 40 },
    { name: "Vote on the new crane", minutes: 20 },
  ]);
  const total = items.reduce((sum, item) => sum + item.minutes, 0);

  return (
    <Tray className="w-full max-w-md">
      <TrayHeader>
        <TrayTitle>Board meeting</TrayTitle>
        <TrayAction className="text-muted-foreground tabular-nums">{formatDuration(total)}</TrayAction>
      </TrayHeader>
      <TraySheet className="p-0">
        <ul className="divide-y">
          {items.map((item, index) => {
            const from = start + items.slice(0, index).reduce((sum, before) => sum + before.minutes, 0);
            return (
              <li key={item.name} className="flex items-center gap-3 px-3 py-2">
                <span className="w-10 shrink-0 text-xs text-muted-foreground tabular-nums">{clock(from)}</span>
                <span className="min-w-0 flex-1 text-sm">{item.name}</span>
                <DurationInput
                  hideLabel
                  label={`Time for ${item.name}`}
                  className="w-28 shrink-0"
                  blocks={false}
                  quick={[]}
                  step={5}
                  value={item.minutes}
                  onValueChange={(minutes) => setItems(items.map((other) => (other === item ? { ...item, minutes } : other)))}
                />
              </li>
            );
          })}
        </ul>
      </TraySheet>
      <TrayFooter>
        Ends at <span className="font-medium text-foreground tabular-nums">{clock(start + total)}</span>
      </TrayFooter>
    </Tray>
  );
}
