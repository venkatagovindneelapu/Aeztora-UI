"use client";

import * as React from "react";
import { XIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const start = ["Design", "Remote", "Full time"];

export default function BadgeRemovable() {
  const [filters, setFilters] = React.useState(start);

  return (
    <div className="flex min-h-7 flex-wrap items-center gap-1.5">
      {filters.map((filter) => (
        <Badge key={filter} variant="secondary" className="h-6 gap-0.5 pr-1">
          {filter}
          <button
            type="button"
            aria-label={`Remove ${filter}`}
            onClick={() => setFilters(filters.filter((item) => item !== filter))}
            className="grid size-4 place-items-center rounded-full text-muted-foreground outline-none hover:bg-foreground/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <XIcon className="size-3" />
          </button>
        </Badge>
      ))}
      {filters.length > 0 ? (
        <Button variant="ghost" size="xs" onClick={() => setFilters([])}>
          Clear all
        </Button>
      ) : (
        <Button variant="outline" size="sm" onClick={() => setFilters(start)}>
          Bring filters back
        </Button>
      )}
    </div>
  );
}
