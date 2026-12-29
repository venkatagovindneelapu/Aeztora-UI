"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { CountNav, CountNavItem } from "@/components/ui/count-nav";

const names = { new: "New", reading: "Being read", talk: "Invited to talk", no: "Turned down" };
type Stage = keyof typeof names;

export default function CountNavShare() {
  const [counts, setCounts] = React.useState<Record<Stage, number>>({ new: 46, reading: 21, talk: 8, no: 65 });
  const [open, setOpen] = React.useState<string>("new");
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  const next: Partial<Record<Stage, Stage>> = { new: "reading", reading: "talk" };
  const to = next[open as Stage];

  return (
    <div className="w-full max-w-72 text-sm">
      <p className="flex items-baseline justify-between px-2.5 pb-2">
        <span className="font-medium">Ceramics residency</span>
        <span className="text-muted-foreground tabular-nums">{total} letters</span>
      </p>
      <CountNav value={open} onValueChange={setOpen} total={total} label="Applications" className="[&_ul]:gap-1">
        {(Object.keys(names) as Stage[]).map((name) => (
          <CountNavItem key={name} value={name} count={counts[name]}>{names[name]}</CountNavItem>
        ))}
      </CountNav>
      <Button
        variant="outline"
        className="mt-3 w-full"
        disabled={!to || !counts[open as Stage]}
        onClick={() => to && setCounts({ ...counts, [open]: counts[open as Stage] - 1, [to]: counts[to] + 1 })}
      >
        {to ? `Move one to “${names[to]}”` : "Nothing to move here"}
      </Button>
    </div>
  );
}
