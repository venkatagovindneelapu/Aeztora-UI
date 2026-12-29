"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { LinkPreview } from "@/components/ui/link-preview";
import { samplePhoto } from "@/lib/sample-photos";

export default function LinkPreviewLoading() {
  const [loading, setLoading] = React.useState(true);

  return (
    <div className="flex w-full max-w-72 flex-col items-start gap-3">
      <LinkPreview
        loading={loading}
        href="https://nightferry.example/timetable"
        title="Winter timetable, Hoek to Harwich"
        description="One crossing a day from 4 November. Cabins open two hours before departure."
        image={samplePhoto("ferry")}
        imageAlt="A white ferry with people on deck"
      />
      <Button variant="outline" size="sm" onClick={() => setLoading(!loading)}>
        {loading ? "Finish loading" : "Load again"}
      </Button>
    </div>
  );
}
