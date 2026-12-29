"use client";

import * as React from "react";
import { BuildStamp } from "@/components/ui/build-stamp";

export default function BuildStampUpdate() {
  const [done, setDone] = React.useState(false);

  return (
    <div className="flex w-full max-w-md flex-col gap-4 rounded-xl border bg-card p-4 shadow-raised">
      <p className="text-sm">
        <span className="font-medium">Ledgerline desktop</span>
        <span className="block text-muted-foreground">{done ? "You have the newest version." : "Your books stay open while it loads."}</span>
      </p>
      <BuildStamp
        product="Ledgerline"
        version={done ? "2.8.0" : "2.7.3"}
        commit={done ? "b91e044" : "5cc07da"}
        builtAt={done ? "2026-12-21T16:05:00Z" : "2026-10-02T08:10:00Z"}
        newer={done ? undefined : "2.8.0"}
        onUpdate={() => setDone(true)}
      />
    </div>
  );
}
