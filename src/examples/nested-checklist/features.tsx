"use client";

import * as React from "react";
import { NestedChecklist, type ChecklistNode } from "@/components/ui/nested-checklist";

const prices: Record<string, number> = { oven: 890, hob: 640, hood: 310, oak: 1250, stone: 1980 };
const euro = (id: string) => `€${prices[id].toLocaleString("en-US")}`;

const kitchen: ChecklistNode[] = [
  {
    id: "machines",
    label: "Machines",
    children: [
      { id: "oven", label: "Steam oven", note: euro("oven") },
      { id: "hob", label: "Induction hob", note: euro("hob") },
      { id: "hood", label: "Quiet hood", note: euro("hood") },
    ],
  },
  {
    id: "tops",
    label: "Worktops",
    children: [
      { id: "oak", label: "Oiled oak, 3 m", note: euro("oak") },
      { id: "stone", label: "Slate, 2 m", note: euro("stone") },
    ],
  },
];

export default function NestedChecklistFeatures() {
  const [picked, setPicked] = React.useState(["oven", "hob", "hood", "oak"]);

  return (
    <div className="w-full max-w-sm">
      <NestedChecklist label="Parts of the kitchen" items={kitchen} value={picked} onValueChange={setPicked} strike={false} />
      <p aria-live="polite" className="mt-2 flex justify-between border-t px-2 pt-3 font-medium">
        Together
        <span className="tabular-nums">€{picked.reduce((sum, id) => sum + prices[id], 0).toLocaleString("en-US")}</span>
      </p>
    </div>
  );
}
