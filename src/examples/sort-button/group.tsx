"use client";

import * as React from "react";
import { motion } from "motion/react";
import { SortButton, SortGroup, type Sort } from "@/components/ui/sort-button";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const runs = [
  { route: "Harbour loop", km: 8.4, minutes: 44, day: "Mon" },
  { route: "Dune path", km: 12.1, minutes: 71, day: "Wed" },
  { route: "Old town steps", km: 5.2, minutes: 33, day: "Fri" },
  { route: "Lighthouse and back", km: 16.8, minutes: 94, day: "Sun" },
];

export default function SortButtonGroup() {
  const [sort, setSort] = React.useState<Sort>({ by: "km", direction: "desc" });
  const reduceMotion = useReducedMotion();
  const key = sort?.by as "km" | "minutes" | undefined;
  const sorted = key ? runs.toSorted((a, b) => (a[key] - b[key]) * (sort?.direction === "asc" ? 1 : -1)) : runs;

  return (
    <div className="grid w-full max-w-sm gap-3">
      <SortGroup value={sort} onValueChange={setSort}>
        <SortButton size="sm" name="km" first="desc" clearable ascText="shortest first" descText="longest first">
          Distance
        </SortButton>
        <SortButton size="sm" name="minutes" clearable ascText="fastest first" descText="slowest first">
          Time
        </SortButton>
      </SortGroup>
      <ol className="border-t">
        {sorted.map((run) => (
          <motion.li
            key={run.route}
            layout={reduceMotion ? false : "position"}
            transition={{ type: "spring", stiffness: 420, damping: 36 }}
            className="grid grid-cols-[2.5rem_1fr_4rem_4rem] items-baseline border-b py-2 text-sm tabular-nums"
          >
            <span className="font-mono text-xs text-muted-foreground">{run.day}</span>
            <span className="truncate font-medium">{run.route}</span>
            <span className="text-right">{run.km} km</span>
            <span className="text-right text-muted-foreground">{run.minutes} min</span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
