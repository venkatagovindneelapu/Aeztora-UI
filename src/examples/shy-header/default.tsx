"use client";

import * as React from "react";
import { SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ShyHeader, ShyHeaderBar } from "@/components/ui/shy-header";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photos. Put your own in their place.
const stories = [
  { title: "The lamp that never went out", photo: "lighthouse-night", alt: "A lighthouse beam over a dark sea", line: "Four keepers, one light, 96 winters.", time: "11 min" },
  { title: "Low water, high rent", photo: "low-tide", alt: "Small boats lying on the sand at low tide", line: "Why the last berth in the bay costs more than a flat.", time: "7 min" },
  { title: "Reading a wave", photo: "wave", alt: "The inside of a breaking wave", line: "What a surfer sees two seconds before you do.", time: "5 min" },
];

export default function ShyHeaderDemo() {
  const page = React.useRef<HTMLDivElement>(null);

  return (
    <div
      ref={page}
      tabIndex={0}
      role="region"
      aria-label="Shoreline magazine"
      className="relative h-80 w-full max-w-md overflow-y-auto rounded-xl border bg-background outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <ShyHeader container={page}>
        <ShyHeaderBar>
          <span className="font-heading text-lg font-semibold tracking-tight">Shoreline</span>
          <Button variant="ghost" size="icon" aria-label="Search" className="ml-auto">
            <SearchIcon />
          </Button>
          <Button size="sm">Subscribe</Button>
        </ShyHeaderBar>
      </ShyHeader>
      <div className="grid gap-8 px-4 pb-8">
        {stories.map((story) => (
          <article key={story.title}>
            <img src={samplePhoto(story.photo)} alt={story.alt} className="aspect-[2/1] w-full rounded-lg object-cover" />
            <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-balance">{story.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {story.line} {story.time}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
