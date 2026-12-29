"use client";

import * as React from "react";
import { ErrorSummary } from "@/components/ui/error-summary";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const rows = [
  { id: "ec-mon", day: "Monday", start: "8.2" },
  { id: "ec-tue", day: "Tuesday", start: "27" },
  { id: "ec-wed", day: "Wednesday", start: "7.5" },
  { id: "ec-thu", day: "Thursday", start: "" },
];

export default function ErrorSummaryCompact() {
  const [hours, setHours] = React.useState(() => Object.fromEntries(rows.map((row) => [row.id, row.start])));
  const errors = rows.flatMap(({ id, day }) => {
    if (hours[id].trim() === "") return [{ id, label: day, message: "Hours are missing." }];
    return Number(hours[id]) <= 24 ? [] : [{ id, label: day, message: "A day has 24 hours." }];
  });

  return (
    <div className="grid w-full max-w-md gap-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {rows.map(({ id, day }) => (
          <div key={id} className="grid gap-1.5">
            <Label htmlFor={id}>{day}</Label>
            <Input id={id} inputMode="decimal" className="tabular-nums" value={hours[id]} aria-invalid={errors.some((error) => error.id === id)} onChange={(event) => setHours({ ...hours, [id]: event.target.value })} />
          </div>
        ))}
      </div>
      <ErrorSummary variant="compact" errors={errors} doneTitle="All four days are filled in" />
    </div>
  );
}
