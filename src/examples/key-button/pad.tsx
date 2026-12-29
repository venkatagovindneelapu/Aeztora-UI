"use client";

import * as React from "react";
import { ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, ArrowUpIcon, SailboatIcon } from "lucide-react";
import { KeyButton } from "@/components/ui/key-button";

const SIZE = 7;
const clamp = (value: number) => Math.min(SIZE - 1, Math.max(0, value));

export default function KeyButtonPad() {
  const [boat, setBoat] = React.useState({ x: 3, y: 2 });
  const move = (x: number, y: number) => setBoat((now) => ({ x: clamp(now.x + x), y: clamp(now.y + y) }));

  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <div className="relative size-42 bg-card ring-1 ring-foreground/10">
        <div aria-hidden className="grid size-full grid-cols-7 grid-rows-7 *:border-r *:border-b">
          {Array.from({ length: SIZE * SIZE }, (_, cell) => (
            <span key={cell} />
          ))}
        </div>
        <SailboatIcon
          aria-hidden
          className="absolute top-0 left-0 size-6 p-1 text-brand transition-transform duration-200 ease-out motion-reduce:transition-none"
          style={{ transform: `translate(${boat.x * 100}%, ${boat.y * 100}%)` }}
        />
        <span role="status" className="sr-only">
          Column {boat.x + 1}, row {boat.y + 1}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        <KeyButton size="cap" shortcut="w" aria-label="Up" className="col-start-2" onClick={() => move(0, -1)}>
          <ArrowUpIcon />
        </KeyButton>
        <KeyButton size="cap" shortcut="a" aria-label="Left" className="col-start-1" onClick={() => move(-1, 0)}>
          <ArrowLeftIcon />
        </KeyButton>
        <KeyButton size="cap" shortcut="s" aria-label="Down" onClick={() => move(0, 1)}>
          <ArrowDownIcon />
        </KeyButton>
        <KeyButton size="cap" shortcut="d" aria-label="Right" onClick={() => move(1, 0)}>
          <ArrowRightIcon />
        </KeyButton>
        <p className="col-span-3 mt-1 text-center text-xs text-muted-foreground">Press W, A, S or D</p>
      </div>
    </div>
  );
}
