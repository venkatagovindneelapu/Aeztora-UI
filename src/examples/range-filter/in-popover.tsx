"use client";

import * as React from "react";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { RangeFilter } from "@/components/ui/range-filter";

const all: [number, number] = [20, 180];
const buckets = [1, 4, 9, 17, 26, 30, 24, 19, 22, 28, 21, 13, 8, 7, 4, 3, 2, 1, 1, 1];

export default function RangeFilterInPopover() {
  const [size, setSize] = React.useState<[number, number]>([45, 95]);
  const active = size[0] !== all[0] || size[1] !== all[1];

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Size
        {active ? <span className="text-muted-foreground">{size.join(" to ")} m²</span> : null}
        <ChevronDownIcon data-icon="inline-end" className="text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent className="w-72 gap-4 p-4">
        <RangeFilter
          buckets={buckets}
          min={all[0]}
          max={all[1]}
          step={5}
          value={size}
          onValueChange={setSize}
          formatValue={(area) => `${area} m²`}
          labels={["From", "Up to"]}
        />
        <Button variant="outline" size="sm" disabled={!active} onClick={() => setSize(all)}>
          Any size
        </Button>
      </PopoverContent>
    </Popover>
  );
}
