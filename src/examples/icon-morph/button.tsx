"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { IconMorph, type MorphIcon } from "@/components/ui/icon-morph";

const steps: { icon: MorphIcon; words: string; hint: string }[] = [
  { icon: "download", words: "Download the plan", hint: "PDF, 2.4 MB" },
  { icon: "stop", words: "Stop", hint: "1.1 of 2.4 MB" },
  { icon: "check", words: "Saved", hint: "In your downloads" },
];

export default function IconMorphButton() {
  const [at, setAt] = React.useState(0);
  const step = steps[at] ?? steps[0]!;

  React.useEffect(() => {
    if (at === 0) return;
    const wait = setTimeout(() => setAt((at + 1) % steps.length), at === 1 ? 1500 : 1800);
    return () => clearTimeout(wait);
  }, [at]);

  return (
    <div className="flex w-full max-w-sm items-center gap-4 border bg-card p-4 shadow-raised">
      <span className="flex size-14 shrink-0 items-center justify-center bg-muted"><IconMorph icon={step.icon} turn={45} className="size-7" /></span>
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-medium">Kitchen plan, version 3</p>
        <p aria-live="polite" className="text-muted-foreground tabular-nums">{step.hint}</p>
      </div>
      <Button variant={at === 0 ? "default" : "outline"} size="icon-lg" aria-label={step.words} onClick={() => setAt(at === 0 ? 1 : 0)}><IconMorph icon={step.icon} turn={45} /></Button>
    </div>
  );
}
