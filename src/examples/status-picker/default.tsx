"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StatusPicker, type PickerStatus } from "@/components/ui/status-picker";
import { facePhoto, samplePhoto } from "@/lib/sample-photos";

const statuses: PickerStatus[] = [
  { value: "idea", label: "Only an idea", progress: 0, open: true },
  { value: "planned", label: "Planned", progress: 0 },
  { value: "bench", label: "On the bench", progress: 0.35 },
  { value: "drying", label: "Drying", progress: 0.75 },
  { value: "done", label: "Done", progress: 1 },
  { value: "no", label: "Will not happen", progress: 0, stopped: true },
];
const notes: Record<string, string> = {
  idea: "Nobody has said yes yet.",
  planned: "Wood is here. Starts on Monday.",
  bench: "Leg is off, the glue dries until noon.",
  drying: "Second coat of oil. Do not touch until Friday.",
  done: "Ready to go home. The owner got a message.",
  no: "Too much worm in the frame. Send it back.",
};

export default function StatusPickerDemo() {
  const [status, setStatus] = React.useState("bench");

  return (
    <article className="flex w-full max-w-md overflow-hidden rounded-xl bg-card text-sm shadow-raised ring-1 ring-foreground/10">
      {/* Sample photo. Put your own in its place. */}
      <img src={samplePhoto("chair-1")} alt="A wooden chair with a light seat" className="w-2/5 object-cover" />
      <div className="flex min-w-0 flex-1 flex-col items-start p-4">
        <p className="text-muted-foreground tabular-nums">Repair 118</p>
        <h3 className="text-lg leading-6 font-semibold tracking-tight">Chair with a loose leg</h3>
        <StatusPicker statuses={statuses} value={status} onValueChange={setStatus} label="Repair 118" className="mt-4 -ml-px" />
        <p aria-live="polite" className="mt-3 min-h-10 text-pretty text-muted-foreground">{notes[status]}</p>
        <p className="mt-auto flex items-center gap-2 pt-3">
          <Avatar size="xs">
            <AvatarImage src={facePhoto("Leif")} alt="" />
            <AvatarFallback>L</AvatarFallback>
          </Avatar>
          Leif Bakken
        </p>
      </div>
    </article>
  );
}
