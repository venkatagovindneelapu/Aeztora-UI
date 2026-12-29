"use client";

import * as React from "react";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";
import { StaggerGrid, type StaggerFrom } from "@/components/ui/stagger-grid";
import { samplePhoto } from "@/lib/sample-photos";

/** Sample photos. Put your own in their place. */
const shelf = [
  { photo: "bowl", name: "Oat bowl", kind: "table" }, { photo: "kettle", name: "Camp kettle", kind: "stove" }, { photo: "plate", name: "Slate plate", kind: "table" },
  { photo: "pan", name: "Steel pan", kind: "stove" }, { photo: "speckled-mug", name: "Beach mug", kind: "table" }, { photo: "gooseneck", name: "Slow kettle", kind: "stove" },
  { photo: "pitcher", name: "Dot pitcher", kind: "table" }, { photo: "teapot", name: "Clay pot", kind: "stove" },
];
const starts: Record<string, StaggerFrom> = { all: "first", table: "center", stove: "last" };

export default function StaggerGridFilter() {
  const [kind, setKind] = React.useState("all");
  const shown = shelf.filter((item) => kind === "all" || item.kind === kind);

  return (
    <div className="flex w-full max-w-lg flex-col gap-3 self-start">
      <SegmentedControl aria-label="Show" value={kind} onValueChange={(next) => setKind(String(next))}>
        <SegmentedControlItem value="all">Everything</SegmentedControlItem>
        <SegmentedControlItem value="table">Table</SegmentedControlItem>
        <SegmentedControlItem value="stove">Stove</SegmentedControlItem>
      </SegmentedControl>
      <StaggerGrid key={kind} from={starts[kind]} effect="turn" spread={0.35} className="grid-cols-4 content-start gap-2">
        {shown.map((item) => (
          <figure key={item.name} className="min-w-0 border bg-card">
            <img src={samplePhoto(item.photo)} alt={item.name} className="aspect-square w-full object-cover" />
            <figcaption className="truncate px-2 py-1.5 text-xs">{item.name}</figcaption>
          </figure>
        ))}
      </StaggerGrid>
    </div>
  );
}
