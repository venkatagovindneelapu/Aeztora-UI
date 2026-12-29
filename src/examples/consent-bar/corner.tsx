"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ConsentBar, type ConsentPurpose } from "@/components/ui/consent-bar";
import { samplePhoto } from "@/lib/sample-photos";

const purposes: ConsentPurpose[] = [
  { value: "language", name: "Your language", text: "So you do not have to pick it again.", required: true },
  { value: "count", name: "Counting visits", text: "Once a day, without names." },
];

export default function ConsentBarCorner() {
  const [open, setOpen] = React.useState(true);

  return (
    <div className="relative h-116 w-full overflow-hidden rounded-xl ring-1 sm:h-96 ring-foreground/10">
      <img src={samplePhoto("coast")} alt="A rocky coast" className="size-full object-cover" />
      {open ? null : <Button variant="outline" className="absolute right-3 bottom-3 bg-background!" onClick={() => setOpen(true)}>Cookies</Button>}
      <ConsentBar className="absolute" layout="card" open={open} onOpenChange={setOpen} title="Two small cookies" description="One for your language, one to count visits." purposes={purposes} refuseText="Only one" acceptText="Both" chooseText="What do they do?" />
    </div>
  );
}
