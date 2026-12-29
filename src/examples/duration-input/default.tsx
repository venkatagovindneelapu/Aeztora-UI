"use client";

import * as React from "react";
import { DurationInput } from "@/components/ui/duration-input";

const RATE = 84;

export default function DurationInputDemo() {
  const [minutes, setMinutes] = React.useState(105);

  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-heading font-medium">Sanding the hull, second pass</h3>
          <p className="text-sm text-muted-foreground">Boatyard Lund, Tuesday</p>
        </div>
        <p className="text-right font-medium tabular-nums">${((minutes / 60) * RATE).toFixed(2)}</p>
      </div>
      <DurationInput label="Time spent" value={minutes} onValueChange={setMinutes} />
    </div>
  );
}
