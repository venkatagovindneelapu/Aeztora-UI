"use client";

import * as React from "react";
import { RotateCcwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ShimmerText } from "@/components/ui/shimmer-text";

export default function ShimmerTextHeadline() {
  const [run, setRun] = React.useState(0);
  return (
    <div className="w-full max-w-lg">
      <h3>
        <ShimmerText key={run} once tone="brand" duration={2.6} className="font-heading text-5xl font-semibold tracking-tight text-balance data-active:text-foreground">
          Polished by hand since 1974
        </ShimmerText>
      </h3>
      <Button variant="ghost" size="sm" className="mt-5 -ml-2.5" onClick={() => setRun(run + 1)}><RotateCcwIcon />Play again</Button>
    </div>
  );
}
