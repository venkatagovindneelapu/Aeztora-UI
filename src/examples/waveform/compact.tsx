"use client";

import * as React from "react";
import { Waveform } from "@/components/ui/waveform";

const shape = (seed: number, fall: number) =>
  Array.from({ length: 60 }, (_, i) => Math.abs(Math.sin(i * seed) * Math.cos(i * 0.4)) * Math.max(0.15, 1 - (i / 60) * fall));
const sounds = [
  { name: "Door, oak, closing", length: 1.8, peaks: shape(1.3, 1.1), at: 0 },
  { name: "Gulls over the quay", length: 14.2, peaks: shape(2.1, 0.1), at: 5.1 },
  { name: "Rain on canvas", length: 32, peaks: shape(0.7, 0.2), at: 0 },
];

export default function WaveformCompact() {
  return (
    <ul className="w-full max-w-md divide-y rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
      {sounds.map((sound) => (
        <li key={sound.name} className="grid grid-cols-[minmax(0,1fr)_8rem_2.5rem] items-center gap-4 px-3 py-2.5 text-sm">
          <span className="truncate font-medium">{sound.name}</span>
          <Waveform aria-label={`Position in ${sound.name}`} peaks={sound.peaks} duration={sound.length} defaultValue={sound.at} bars={32} height={28} />
          <span className="text-right text-xs text-muted-foreground tabular-nums">{sound.length} s</span>
        </li>
      ))}
    </ul>
  );
}
