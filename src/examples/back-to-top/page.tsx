"use client";

import * as React from "react";
import { BackToTop } from "@/components/ui/back-to-top";

const calls = [
  ["09:02", "Water in the cellar, Kade 12", "Ruben"],
  ["09:20", "No heat on the third floor", "Imke"],
  ["09:41", "Lift stands still with doors open", "Pavel"],
  ["10:05", "Broken window, bike store", "Ruben"],
  ["10:33", "Key lost, new cylinder needed", "Odile"],
  ["10:58", "Gutter hangs loose over the entrance", "Imke"],
  ["11:15", "Smoke alarm beeps every minute", "Pavel"],
  ["11:42", "Hot water only until 7 in the morning", "Odile"],
  ["12:10", "Garage gate opens halfway", "Ruben"],
  ["12:36", "Light in the stairwell flickers", "Imke"],
  ["13:04", "Neighbour hears knocking in the pipes", "Pavel"],
  ["13:29", "Bell of number 31 does nothing", "Odile"],
];

export default function BackToTopPage() {
  const list = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    list.current?.scrollTo({ top: 400 });
  }, []);

  return (
    <div className="relative w-full max-w-md overflow-hidden rounded-xl border">
      <div ref={list} tabIndex={0} role="region" aria-label="Repair calls today" className="h-72 overflow-y-auto pb-14 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset">
        <ul className="divide-y text-sm">
          {calls.map(([time, what, who]) => (
            <li key={time} className="flex items-center gap-3 px-4 py-2.5">
              <span className="text-muted-foreground tabular-nums">{time}</span>
              <span className="min-w-0 flex-1 truncate">{what}</span>
              <span className="text-muted-foreground">{who}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
        <BackToTop container={list} showAfter={80} showLabel label="First call of the day" className="pointer-events-auto" />
      </div>
    </div>
  );
}
