"use client";

import * as React from "react";
import { PhotoRows, PhotoRowsItem } from "@/components/ui/photo-rows";
import { Slider } from "@/components/ui/slider";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photos. Put your own in their place.
const photos = [
  { name: "kitchen", alt: "A kitchen with a window", ratio: 1.33 },
  { name: "chair-3", alt: "An oak armchair", ratio: 0.8 },
  { name: "lamp-desk", alt: "A desk with a black lamp", ratio: 1.5 },
  { name: "vase", alt: "A blue vase", ratio: 0.7 },
  { name: "living-room", alt: "A bright living room", ratio: 1.6 },
  { name: "throw", alt: "A grey woven throw", ratio: 1 },
  { name: "stool", alt: "A wooden stool", ratio: 0.75 },
  { name: "renovation-after", alt: "A finished room with a wooden floor", ratio: 1.33 },
  { name: "lamp-head", alt: "A cream desk lamp", ratio: 1.1 },
  { name: "table", alt: "A small oak side table", ratio: 0.9 },
];

export default function PhotoRowsDensity() {
  const [height, setHeight] = React.useState(84);
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <div className="flex items-center gap-4 text-sm">
        <span className="shrink-0 font-medium">Row height</span>
        <Slider aria-label="Row height" min={56} max={176} step={8} value={height} onValueChange={(next) => setHeight(Number(next))} />
        <span className="w-14 shrink-0 text-right text-muted-foreground tabular-nums">{height} px</span>
      </div>
      <PhotoRows height={height} gap={6}>
        {photos.map((photo) => (
          <PhotoRowsItem key={photo.name} src={samplePhoto(photo.name)} alt={photo.alt} ratio={photo.ratio} />
        ))}
      </PhotoRows>
    </div>
  );
}
