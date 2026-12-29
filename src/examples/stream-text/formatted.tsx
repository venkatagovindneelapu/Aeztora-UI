"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { StreamCaret, useStreamedText } from "@/components/ui/stream-text";

const recipe = `## Lentil soup for four
Ready in **35 minutes**, one pan.
- Soften **2 onions** in oil for 8 minutes
- Add **300 g red lentils** and 1.2 litres of stock
- Simmer for 20 minutes, then stir in lemon
- Freeze what is left for up to **3 months** `;

/** Stands in for a Markdown renderer: a heading, bullets and bold words. */
function Line({ children, end }: { children: string; end?: React.ReactNode }) {
  const words = children
    .replace(/^(## |- )/, "")
    .split("**")
    .map((part, index) => (index % 2 ? <strong key={index} className="font-semibold">{part}</strong> : part));
  if (children.startsWith("## ")) return <h3 className="font-heading text-base font-semibold">{words}{end}</h3>;
  if (children.startsWith("- ")) return <p className="border-l-2 pl-3">{words}{end}</p>;
  return <p className="text-muted-foreground">{words}{end}</p>;
}

export default function StreamTextFormatted() {
  const [round, setRound] = React.useState(0);
  return (
    <div className="flex w-full max-w-md flex-col items-start gap-4">
      <Recipe key={round} />
      <Button variant="outline" onClick={() => setRound(round + 1)}>
        Write it again
      </Button>
    </div>
  );
}

function Recipe() {
  const { visible, writing, settled } = useStreamedText(recipe, { fromStart: true, pace: 16 });
  const lines = visible.split("\n");
  return (
    <div aria-live="polite" aria-busy={!settled} className="min-h-48 w-full space-y-2 border bg-card p-4 text-sm/relaxed shadow-raised">
      {lines.map((line, index) => (
        <Line key={index} end={!settled && index === lines.length - 1 ? <StreamCaret writing={writing} /> : null}>
          {line}
        </Line>
      ))}
    </div>
  );
}
