"use client";

import * as React from "react";
import { PriceTag } from "@/components/ui/price-tag";
import { Switch } from "@/components/ui/switch";
import { samplePhoto } from "@/lib/sample-photos";

export default function PriceTagDemo() {
  const [member, setMember] = React.useState(true);

  return (
    <div className="grid w-full max-w-md grid-cols-[2fr_3fr] border bg-card shadow-raised">
      {/* Sample photo. Put your own in its place. */}
      <img src={samplePhoto("gooseneck")} alt="A black gooseneck kettle with a wooden handle" className="size-full min-h-44 object-cover" />
      <div className="flex flex-col p-4">
        <p className="text-sm font-medium">Tarn pouring kettle</p>
        <p className="text-xs text-muted-foreground">0.9 litre, matt black</p>
        <PriceTag className="mt-4 min-h-18" size="lg" value={member ? 96.75 : 129} was={member ? 129 : undefined} />
        <label className="mt-auto flex items-center gap-2 border-t pt-3 text-sm">
          <Switch checked={member} onCheckedChange={setMember} />
          Member price
        </label>
      </div>
    </div>
  );
}
