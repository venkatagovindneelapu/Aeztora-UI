"use client";

import * as React from "react";
import { ArrowUpIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlanBadge } from "@/components/ui/plan-badge";
import { Tray, TrayDescription, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const plans = ["Free", "Solo", "Studio", "Company"];
const start = [
  { name: "Harbour Print", people: "31 people", plan: 4 },
  { name: "Kestrel Films", people: "8 people", plan: 2 },
  { name: "Moss and Pine", people: "1 person", plan: 1 },
];

export default function PlanBadgeDemo() {
  const [rows, setRows] = React.useState(start);
  const moveUp = (name: string) =>
    setRows((now) => now.map((row) => (row.name === name ? { ...row, plan: row.plan + 1 } : row)));

  return (
    <Tray className="w-full max-w-sm">
      <TrayHeader>
        <TrayTitle>Workspaces</TrayTitle>
        <TrayDescription>3</TrayDescription>
      </TrayHeader>
      <TraySheet className="divide-y py-0">
        {rows.map((row) => (
          <div key={row.name} className="flex h-14 items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{row.name}</p>
              <p className="text-xs text-muted-foreground">{row.people}</p>
            </div>
            <PlanBadge level={row.plan} variant={row.plan === 4 ? "ink" : "outline"}>
              {plans[row.plan - 1]}
            </PlanBadge>
            <Button
              size="icon"
              variant="ghost"
              disabled={row.plan === 4}
              aria-label={`Move ${row.name} up one plan`}
              onClick={() => moveUp(row.name)}
            >
              <ArrowUpIcon />
            </Button>
          </div>
        ))}
      </TraySheet>
    </Tray>
  );
}
