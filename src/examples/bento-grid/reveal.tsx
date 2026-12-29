"use client";

import * as React from "react";
import { RotateCcwIcon } from "lucide-react";
import { BentoCell, BentoContent, BentoGrid, BentoLabel, BentoMedia, BentoTitle } from "@/components/ui/bento-grid";
import { Button } from "@/components/ui/button";

const steps = [
  { title: "Measure the room", detail: "4.20 by 3.65 m", colSpan: 2 },
  { title: "Pick a floor", detail: "Oak, 14 mm" },
  { title: "Count the boards", detail: "63 boards" },
  { title: "Add the offcuts", detail: "8% extra", colSpan: 2 },
];

export default function BentoGridReveal() {
  const [run, setRun] = React.useState(0);

  return (
    <div className="grid w-full max-w-2xl gap-3">
      <BentoGrid key={run} reveal columns={3} className="[--bento-row:--spacing(32)]">
        {steps.map((step, i) => (
          <BentoCell key={step.title} colSpan={step.colSpan}>
            <BentoMedia className="justify-end p-3">
              <p className="text-2xl font-semibold tracking-tight tabular-nums">{step.detail}</p>
            </BentoMedia>
            <BentoContent>
              <BentoLabel>Step {i + 1}</BentoLabel>
              <BentoTitle>{step.title}</BentoTitle>
            </BentoContent>
          </BentoCell>
        ))}
      </BentoGrid>
      <Button variant="outline" size="sm" className="justify-self-start" onClick={() => setRun(run + 1)}>
        <RotateCcwIcon data-icon="inline-start" />
        Play again
      </Button>
    </div>
  );
}
