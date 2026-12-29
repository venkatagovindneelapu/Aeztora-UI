"use client";

import * as React from "react";
import { ExportMenu } from "@/components/ui/export-menu";
import { samplePhoto } from "@/lib/sample-photos";

export default function ExportMenuFailsDemo() {
  const tries = React.useRef(0);

  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl bg-card text-sm shadow-raised ring-1 ring-foreground/10">
      {/* Sample photo. Put your own in its place. */}
      <img src={samplePhoto("marina")} alt="Boats at a jetty, seen from above" className="h-28 w-full object-cover object-top" />
      <div className="grid gap-3 p-4">
      <p className="text-pretty text-muted-foreground">
        <span className="block font-heading text-base font-medium text-foreground">Harbour season report</span>
        24 pages on moorings, visitors and fees. The first try stops at 60 percent.
      </p>
      <div className="flex min-h-10 items-center">
      <ExportMenu
        label="Make report"
        formats={[{ value: "pdf", label: "PDF", detail: "24 pages with charts" }, { value: "docx", label: "Word", detail: "To edit it further" }]}
        onExport={async ({ format }, { report, signal }) => {
          tries.current += 1;
          for (let tick = 0; tick <= 30; tick++) {
            if (signal.aborted) throw new Error("Stopped");
            if (tick === 18 && tries.current % 2 === 1) throw new Error("The chart server did not answer.");
            report(tick / 30, `Page ${Math.max(1, Math.round((tick / 30) * 24))} of 24`);
            await new Promise((resolve) => setTimeout(resolve, 60));
          }
          return { name: `season-report.${format}`, size: "3.8 MB" };
        }}
      />
      </div>
      </div>
    </div>
  );
}
