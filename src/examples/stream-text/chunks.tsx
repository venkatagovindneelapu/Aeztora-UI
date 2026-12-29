"use client";

import * as React from "react";
import { PlayIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StreamText } from "@/components/ui/stream-text";

const story =
  "The 06:42 to Harrow was cancelled because the driver was held up at Ludlow. The next one leaves at 07:10 from platform 2 and stops everywhere. If you need to be there by 08:00, take the 07:04 bus from the front of the station instead.";
const cuts = [0, 21, 75, 88, 164, 171, 236, story.length];

export default function StreamTextChunks() {
  const [piece, setPiece] = React.useState(3);
  const text = story.slice(0, cuts[piece]);
  const streaming = piece < cuts.length - 1;

  React.useEffect(() => {
    if (!streaming) return;
    const timer = setTimeout(() => setPiece(piece + 1), 900);
    return () => clearTimeout(timer);
  }, [piece, streaming]);

  return (
    <div className="w-full max-w-2xl">
      <div className="grid gap-px border bg-border sm:grid-cols-2">
        <div className="min-h-44 bg-card p-4">
          <p className="mb-3 text-xs text-muted-foreground">As it comes in</p>
          <p className="text-sm/relaxed">{text}</p>
        </div>
        <div className="min-h-44 bg-card p-4">
          <p className="mb-3 text-xs text-muted-foreground">With streaming text</p>
          <StreamText text={text} streaming={streaming} pace={12} />
        </div>
      </div>
      <Button variant="outline" className="mt-3" onClick={() => setPiece(0)} disabled={piece === 0}>
        <PlayIcon data-icon="inline-start" />
        Play again
      </Button>
    </div>
  );
}
