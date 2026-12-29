"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { RangeFilter } from "@/components/ui/range-filter";

const buckets = [2, 3, 6, 9, 15, 22, 31, 38, 42, 47, 44, 39, 36, 29, 25, 21, 16, 14, 12, 9, 8, 6, 5, 4, 3, 3, 2, 2, 1, 4];

export default function RangeFilterDemo() {
  const [[low, high], setPrice] = React.useState<[number, number]>([80, 260]);
  const homes = buckets.filter((_, i) => i * 20 + 10 >= low && i * 20 + 10 <= high).reduce((sum, count) => sum + count, 0);

  return (
    <div className="grid w-full max-w-xs gap-4">
      <p className="text-sm font-medium">Price per night</p>
      <RangeFilter
        openEnded
        buckets={buckets}
        max={600}
        step={10}
        value={[low, high]}
        onValueChange={setPrice}
        formatValue={(price) => `$${price}`}
      />
      <Button disabled={!homes}>{homes ? `Show ${homes} homes` : "No homes in this range"}</Button>
    </div>
  );
}
