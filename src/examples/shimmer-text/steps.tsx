"use client";

import * as React from "react";
import { CheckIcon, CircleIcon, LoaderIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ShimmerText } from "@/components/ui/shimmer-text";

const steps = ["Look up the address", "Compare four couriers", "Book the cheapest one", "Print the label"];

export default function ShimmerTextSteps() {
  const [at, setAt] = React.useState(1);
  React.useEffect(() => {
    if (at >= steps.length) return;
    const timer = setTimeout(() => setAt(at + 1), 2600);
    return () => clearTimeout(timer);
  }, [at]);

  return (
    <div className="w-full max-w-sm rounded-xl border bg-card p-5 shadow-raised">
      <ol className="space-y-3 text-sm">
        {steps.map((step, index) => {
          const state = index < at ? "done" : index === at ? "running" : "waiting";
          const Icon = state === "done" ? CheckIcon : state === "running" ? LoaderIcon : CircleIcon;
          return (
            <li key={step} className="flex items-center gap-2.5" aria-current={state === "running" ? "step" : undefined}>
              <Icon aria-hidden className={state === "done" ? "size-4 text-success" : state === "running" ? "size-4 animate-spin text-brand motion-reduce:animate-none" : "size-4 text-muted-foreground/50"} />
              <ShimmerText active={state === "running"} className={state === "waiting" ? "text-muted-foreground" : ""}>{step}</ShimmerText>
            </li>
          );
        })}
      </ol>
      <Button variant="outline" className="mt-5" disabled={at < steps.length} onClick={() => setAt(0)}>Send another</Button>
    </div>
  );
}
