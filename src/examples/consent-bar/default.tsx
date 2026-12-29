"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ConsentBar, type ConsentChoice, type ConsentPurpose } from "@/components/ui/consent-bar";
import { samplePhoto } from "@/lib/sample-photos";

const purposes: ConsentPurpose[] = [
  { value: "basket", name: "Your basket", text: "Remembers what you put in it.", required: true },
  { value: "count", name: "Counting visits", text: "Shows us which pages people read. No names." },
  { value: "video", name: "Videos", text: "Our films play from another site, which sees that you watch." },
];

export default function ConsentBarDemo() {
  const [open, setOpen] = React.useState(true);
  const [choice, setChoice] = React.useState<ConsentChoice | null>(null);
  const allowed = purposes.filter((purpose) => choice?.[purpose.value]).map((purpose) => purpose.name.toLowerCase());

  return (
    // In your own page the bar holds on to the window. Here it holds on to this box.
    <div className="relative h-144 w-full sm:h-96 max-w-3xl overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
      <img src={samplePhoto("still-2")} alt="Things for the table" className="h-44 w-full object-cover" />
      <div className="grid justify-items-start gap-3 p-5">
        <h3 className="font-heading text-2xl font-semibold tracking-tight">Things for a slow breakfast</h3>
        <p className="text-sm text-muted-foreground">{allowed.length ? `Allowed: ${allowed.join(", ")}` : "Nothing decided yet"}</p>
        <Button variant="outline" size="sm" onClick={() => setOpen(true)}>Cookies</Button>
      </div>
      <ConsentBar
        className="absolute"
        open={open}
        onOpenChange={setOpen}
        value={choice}
        onDecide={setChoice}
        title="May we use cookies?"
        description="One keeps your basket. The others are up to you."
        purposes={purposes}
      >
        <a href="#cookies">Read all of it</a>
      </ConsentBar>
    </div>
  );
}
