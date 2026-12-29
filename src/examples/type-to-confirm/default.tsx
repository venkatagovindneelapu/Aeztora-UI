"use client";

import * as React from "react";
import { DatabaseIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TypeToConfirm, TypeToConfirmContent, TypeToConfirmTrigger } from "@/components/ui/type-to-confirm";

const lost = [
  { amount: "214", what: "tables" },
  { amount: "41 GB", what: "of data" },
  { amount: "30 days", what: "of backups" },
];

export default function TypeToConfirmDemo() {
  const [gone, setGone] = React.useState(false);

  return (
    <div className="flex w-full max-w-md items-center gap-3 rounded-xl bg-card p-4 text-sm shadow-raised ring-1 ring-foreground/10">
      <DatabaseIcon className="size-5 shrink-0 text-muted-foreground" />
      <div className="min-w-0 flex-1" aria-live="polite">
        <p className="truncate font-medium">{gone ? "Nothing here any more" : "tide-tables"}</p>
        <p className="truncate text-muted-foreground">{gone ? "tide-tables was deleted" : "Frankfurt, 38 connections"}</p>
      </div>
      {gone ? (
        <Button variant="outline" onClick={() => setGone(false)}>Put it back</Button>
      ) : (
        <TypeToConfirm>
          <TypeToConfirmTrigger render={<Button variant="destructive" />}>Delete</TypeToConfirmTrigger>
          <TypeToConfirmContent
            title="Delete the database tide-tables?"
            description="Two apps still read from it. They stop working at once, and we cannot bring anything back."
            phrase="tide-tables"
            confirmText="Delete database"
            onConfirm={async () => {
              await new Promise((resolve) => setTimeout(resolve, 1200));
              setGone(true);
            }}
          >
            <ul className="grid grid-cols-3 divide-x rounded-lg ring-1 ring-foreground/10">
              {lost.map((item) => (
                <li key={item.what} className="px-3 py-2.5">
                  <p className="text-lg leading-6 font-semibold tracking-tight tabular-nums">{item.amount}</p>
                  <p className="text-muted-foreground">{item.what}</p>
                </li>
              ))}
            </ul>
          </TypeToConfirmContent>
        </TypeToConfirm>
      )}
    </div>
  );
}
