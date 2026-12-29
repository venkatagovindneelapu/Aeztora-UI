"use client";

import * as React from "react";
import { LinkPreview } from "@/components/ui/link-preview";
import { samplePhoto } from "@/lib/sample-photos";

const links = [
  { href: "https://lowlightlamps.example/crane", title: "Crane desk lamp, matt black", note: "€89", image: "lamp-desk" },
  { href: "https://secondshelf.example/oak-stool", title: "Oak bar stool, one left", note: "€45", image: "stool" },
  { href: "https://potters-row.example/speckle", title: "Speckled cup, set of four", note: "€52", image: "speckled-mug" },
];

export default function LinkPreviewCompact() {
  const [removed, setRemoved] = React.useState<string[]>([]);

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      {links
        .filter((link) => !removed.includes(link.href))
        .map((link) => (
          <LinkPreview
            key={link.href}
            layout="compact"
            href={link.href}
            title={link.title}
            note={link.note}
            image={samplePhoto(link.image)}
            onRemove={() => setRemoved((all) => [...all, link.href])}
          />
        ))}
      <p aria-live="polite" className="text-xs text-muted-foreground">
        {links.length - removed.length} of {links.length} links have a preview
      </p>
    </div>
  );
}
