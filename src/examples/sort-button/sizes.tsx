"use client";

import { SortButton } from "@/components/ui/sort-button";

export default function SortButtonSizes() {
  return (
    <div className="flex flex-col items-center gap-3">
      <SortButton size="sm" variant="ghost" defaultValue="asc">
        Name
      </SortButton>
      <SortButton first="desc" defaultValue="desc" ascText="oldest first" descText="newest first">
        Date
      </SortButton>
      <SortButton size="lg" variant="secondary" ascText="worst first" descText="best first" first="desc">
        Rating
      </SortButton>
      <SortButton disabled defaultValue="asc">
        Size
      </SortButton>
    </div>
  );
}
