"use client";

import * as React from "react";
import { NestedChecklist, leavesOf, type ChecklistNode } from "@/components/ui/nested-checklist";
import { Tray, TrayAction, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const trip: ChecklistNode[] = [
  {
    id: "boat",
    label: "Get the boat ready",
    children: [
      { id: "hull", label: "Wash the hull", note: "Mon" },
      { id: "engine", label: "Change the engine oil", note: "Mon" },
      {
        id: "sails",
        label: "Sails",
        children: [
          { id: "main", label: "Mend the mainsail" },
          { id: "jib", label: "Check the jib for wear" },
          { id: "lines", label: "Two new halyards" },
        ],
      },
    ],
  },
  {
    id: "food",
    label: "Food for four days",
    children: [
      { id: "water", label: "60 litres of water", note: "Fri" },
      { id: "dry", label: "Rice, beans, coffee", note: "Fri" },
    ],
  },
  { id: "papers", label: "Papers and insurance" },
];

const all = trip.flatMap(leavesOf);

export default function NestedChecklistDemo() {
  const [done, setDone] = React.useState(["hull", "engine", "main", "water", "dry"]);

  return (
    <Tray className="w-full max-w-md">
      <TrayHeader>
        <TrayTitle>Before we sail</TrayTitle>
        <TrayAction className="text-muted-foreground tabular-nums">{all.length - done.length ? `${all.length - done.length} to go` : "Ready"}</TrayAction>
      </TrayHeader>
      <TraySheet className="p-1.5">
        <NestedChecklist label="Before we sail" items={trip} value={done} onValueChange={setDone} />
      </TraySheet>
    </Tray>
  );
}
