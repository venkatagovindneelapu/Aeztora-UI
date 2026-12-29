"use client";

import * as React from "react";
import { IconMorph, type MorphIcon } from "@/components/ui/icon-morph";
import { cn } from "@/lib/utils";

const pairs: { off: MorphIcon; on: MorphIcon; offName: string; onName: string; turn?: number }[] = [
  { off: "menu", on: "close", offName: "Open menu", onName: "Close menu" },
  { off: "play", on: "pause", offName: "Play", onName: "Pause" },
  { off: "plus", on: "check", offName: "Add", onName: "Added", turn: 90 },
  { off: "sun", on: "moon", offName: "Go dark", onName: "Go light", turn: 120 },
  { off: "search", on: "arrow-right", offName: "Search", onName: "Go" },
  { off: "download", on: "check", offName: "Download", onName: "Saved" },
];

export default function IconMorphDemo() {
  const [on, setOn] = React.useState<number[]>([1]);

  return (
    <div className="grid w-full max-w-md grid-cols-3 border-t border-l">
      {pairs.map((pair, index) => {
        const active = on.includes(index);
        return (
          <button
            key={pair.offName}
            type="button"
            aria-pressed={active}
            onClick={() => setOn(active ? on.filter((one) => one !== index) : [...on, index])}
            className={cn("group flex aspect-square cursor-pointer flex-col items-center justify-center gap-3 border-r border-b text-sm outline-none transition-colors hover:bg-muted/60 focus-visible:z-1 focus-visible:ring-3 focus-visible:ring-ring", active && "bg-muted")}
          >
            <IconMorph icon={active ? pair.on : pair.off} turn={pair.turn} strokeWidth={1.75} className="size-12 transition-transform duration-150 group-active:scale-90" />
            <span className="text-muted-foreground">{active ? pair.onName : pair.offName}</span>
          </button>
        );
      })}
    </div>
  );
}
