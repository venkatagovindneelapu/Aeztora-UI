"use client";

import * as React from "react";
import { InboxIcon, StarIcon } from "lucide-react";
import { ViewTabs, type SavedView } from "@/components/ui/view-tabs";

const letters = [
  { from: "Solveig Moe", about: "The bench by the pond", days: 1, in: ["all", "star"] },
  { from: "Harbour Gazette", about: "Questions about the new bridge", days: 2, in: ["all", "press"] },
  { from: "Colm Byrne", about: "Street light still broken", days: 5, in: ["all", "late"] },
  { from: "Radio Tern", about: "Talk about the summer market", days: 6, in: ["all", "press", "late"] },
  { from: "Ximena Ruiz", about: "Permit for a food stall", days: 9, in: ["all", "late", "star"] },
];
const count = (id: string) => letters.filter((letter) => letter.in.includes(id)).length;

export default function ViewTabsCountsDemo() {
  const [views, setViews] = React.useState<SavedView[]>([
    { id: "all", name: "All", icon: <InboxIcon />, count: count("all"), locked: true },
    { id: "star", name: "Kept", icon: <StarIcon />, count: count("star"), locked: true },
    { id: "late", name: "Too late", count: count("late") },
    { id: "press", name: "Press", count: count("press") },
  ]);
  const [view, setView] = React.useState("late");

  return (
    <div className="w-full max-w-md">
      <ViewTabs views={views} onViewsChange={setViews} value={view} onValueChange={setView} label="Letters" />
      <ul className="divide-y text-sm">
        {letters
          .filter((letter) => letter.in.includes(view))
          .map((letter) => (
            <li key={letter.about} className="flex items-baseline gap-3 px-2.5 py-2.5">
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{letter.about}</span>
                <span className="block truncate text-xs text-muted-foreground">{letter.from}</span>
              </span>
              <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                {letter.days} {letter.days === 1 ? "day" : "days"}
              </span>
            </li>
          ))}
      </ul>
    </div>
  );
}
