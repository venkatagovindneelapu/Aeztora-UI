"use client";

import * as React from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const filters = [
  { value: "open", label: "Open", count: 24 },
  { value: "review", label: "In review", count: 6 },
  { value: "blocked", label: "Blocked", count: 2 },
];

export default function ToggleGroupFilters() {
  const [selected, setSelected] = React.useState(["open", "blocked"]);
  const total = filters.reduce((sum, filter) => (selected.includes(filter.value) ? sum + filter.count : sum), 0);

  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleGroup
        multiple
        size="sm"
        variant="outline"
        value={selected}
        onValueChange={setSelected}
        aria-label="Filter issues"
        className="flex-wrap justify-center"
      >
        {filters.map((filter) => (
          <ToggleGroupItem key={filter.value} value={filter.value} className="gap-1.5">
            {filter.label}
            <span className="text-muted-foreground tabular-nums">{filter.count}</span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p className="text-sm text-muted-foreground tabular-nums" aria-live="polite">
        {selected.length ? `${total} issues shown` : "Pick at least one status to see issues"}
      </p>
    </div>
  );
}
