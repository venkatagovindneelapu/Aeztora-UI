"use client";

import * as React from "react";
import { ShoppingBagIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";
import { ShyHeader, ShyHeaderBar, ShyHeaderPinned } from "@/components/ui/shy-header";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photos. Put your own in their place.
const things = [
  { name: "Speckled cup", kind: "table", photo: "speckled-mug", price: "€24" },
  { name: "Oat bowl", kind: "table", photo: "bowl", price: "€32" },
  { name: "Desk lamp", kind: "light", photo: "lamp-head", price: "€118" },
  { name: "Grey plate", kind: "table", photo: "plate", price: "€28" },
  { name: "Copper lamp", kind: "light", photo: "lamp-bedside", price: "€96" },
  { name: "Ink vase", kind: "table", photo: "vase", price: "€54" },
  { name: "Night lantern", kind: "light", photo: "lantern", price: "€72" },
  { name: "Dotted jug", kind: "table", photo: "pitcher", price: "€46" },
];

export default function ShyHeaderToolbar() {
  const page = React.useRef<HTMLDivElement>(null);
  const [kind, setKind] = React.useState("all");
  const shown = things.filter((thing) => kind === "all" || thing.kind === kind);

  return (
    <div
      ref={page}
      tabIndex={0}
      role="region"
      aria-label="Kuure shop"
      className="relative h-80 w-full max-w-md overflow-y-auto rounded-xl border bg-background outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <ShyHeader container={page}>
        <ShyHeaderBar>
          <span className="font-heading text-lg font-semibold tracking-tight">Kuure</span>
          <Button variant="outline" size="sm" className="ml-auto">
            <ShoppingBagIcon />
            Bag
            <Badge>2</Badge>
          </Button>
        </ShyHeaderBar>
        <ShyHeaderPinned>
          <SegmentedControl size="sm" value={kind} onValueChange={setKind} aria-label="Kind">
            <SegmentedControlItem value="all">All</SegmentedControlItem>
            <SegmentedControlItem value="table">Table</SegmentedControlItem>
            <SegmentedControlItem value="light">Light</SegmentedControlItem>
          </SegmentedControl>
          <span aria-live="polite" className="ml-auto text-sm text-muted-foreground tabular-nums">
            {shown.length} things
          </span>
        </ShyHeaderPinned>
      </ShyHeader>
      <ul className="grid min-h-96 grid-cols-2 content-start gap-4 p-4">
        {shown.map((thing) => (
          <li key={thing.name} className="text-sm">
            <img src={samplePhoto(thing.photo)} alt="" className="aspect-square w-full rounded-lg object-cover" />
            <p className="mt-2 flex justify-between gap-2">
              <span className="truncate font-medium">{thing.name}</span>
              <span className="tabular-nums">{thing.price}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
