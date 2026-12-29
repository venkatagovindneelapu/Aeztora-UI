"use client";

import * as React from "react";
import { BookmarkIcon, MapPinIcon, Maximize2Icon } from "lucide-react";
import { ExpandButton } from "@/components/ui/expand-button";
import { samplePhoto } from "@/lib/sample-photos";

export default function ExpandButtonPhoto() {
  const [saved, setSaved] = React.useState(false);
  const [wide, setWide] = React.useState(false);
  const [place, setPlace] = React.useState(true);

  return (
    <figure className="relative w-full max-w-sm overflow-hidden rounded-xl ring-1 ring-foreground/10">
      {/* Sample photo. Put your own in its place. */}
      <img
        src={samplePhoto("fjord")}
        alt="A green fjord with a waterfall and small farmhouses on the slope"
        className="aspect-4/3 w-full object-cover transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ scale: wide ? 1 : 1.25 }}
      />
      <div className="absolute top-3 right-3 flex flex-col items-end gap-2">
        <ExpandButton
          labelSide="start"
          className="bg-background dark:bg-background dark:hover:bg-muted"
          icon={<BookmarkIcon className={saved ? "fill-current" : undefined} />}
          aria-pressed={saved}
          onClick={() => setSaved(!saved)}
        >
          Save for the trip
        </ExpandButton>
        <ExpandButton
          labelSide="start"
          className="bg-background dark:bg-background dark:hover:bg-muted"
          icon={<Maximize2Icon />}
          aria-pressed={wide}
          onClick={() => setWide(!wide)}
        >
          Show it all
        </ExpandButton>
        <ExpandButton
          labelSide="start"
          className="bg-background dark:bg-background dark:hover:bg-muted"
          icon={<MapPinIcon />}
          open={place}
          aria-pressed={place}
          onClick={() => setPlace(!place)}
        >
          Geiranger, Norway
        </ExpandButton>
      </div>
    </figure>
  );
}
