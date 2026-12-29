"use client";

import * as React from "react";
import { ImageHotspots } from "@/components/ui/image-hotspots";
import { samplePhoto } from "@/lib/sample-photos";

export default function ImageHotspotsParts() {
  const [part, setPart] = React.useState<number | null>(1);
  return (
    <ImageHotspots
      className="max-w-sm"
      pictureClassName="aspect-4/3"
      zoom={1}
      value={part}
      onValueChange={setPart}
      // Sample photo. Put your own in its place.
      src={samplePhoto("grinder")}
      alt="A hand coffee grinder with a brass crank and beans in the bowl"
      hint="Spare parts for the Alder hand mill."
      spots={[
        { x: 80, y: 14, title: "Walnut knob", text: "Screws on. No tools needed.", detail: "€6" },
        { x: 69, y: 34, title: "Brass crank", text: "Fits every mill made after 2014.", detail: "€22" },
        { x: 47, y: 76, title: "Bean bowl", text: "Holds 40 g, enough for three cups.", detail: "€18" },
      ]}
    />
  );
}
