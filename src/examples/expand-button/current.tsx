"use client";

import * as React from "react";
import { CalendarIcon, ListTodoIcon, MapIcon, UsersIcon } from "lucide-react";
import { ExpandButton } from "@/components/ui/expand-button";

const views = [
  { id: "day", icon: <CalendarIcon />, words: "Today", count: "6 visits, the first at 08:30" },
  { id: "map", icon: <MapIcon />, words: "Route", count: "41 km over 6 stops" },
  { id: "tasks", icon: <ListTodoIcon />, words: "To do", count: "3 parts to order before noon" },
  { id: "team", icon: <UsersIcon />, words: "Team", count: "4 of 5 vans are out" },
];

export default function ExpandButtonCurrent() {
  const [view, setView] = React.useState("map");

  return (
    <div className="grid justify-items-center gap-4">
      <div role="group" aria-label="View" className="flex gap-1 rounded-lg bg-muted p-1 ring-1 ring-foreground/5">
        {views.map((item) => (
          <ExpandButton
            key={item.id}
            size="lg"
            icon={item.icon}
            open={view === item.id}
            variant={view === item.id ? "default" : "ghost"}
            aria-pressed={view === item.id}
            onClick={() => setView(item.id)}
          >
            {item.words}
          </ExpandButton>
        ))}
      </div>
      <p aria-live="polite" className="text-sm text-muted-foreground tabular-nums">
        {views.find((item) => item.id === view)?.count}
      </p>
    </div>
  );
}
