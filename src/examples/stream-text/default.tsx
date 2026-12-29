"use client";

import * as React from "react";
import { RotateCcwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StreamText } from "@/components/ui/stream-text";
import { Tray, TrayAction, TrayDescription, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const answer =
  "Water the fiddle leaf fig once the top 3 cm of soil is dry, about every nine days in winter.\n\nThe brown edges point to dry air, not thirst. Move it a metre away from the radiator and wipe the leaves with a damp cloth. New leaves should come in clean by March.";

/** Pretends to be a network: pieces of any length at any moment. */
function useFakeStream(text: string, from: number) {
  const [length, setLength] = React.useState(from);
  React.useEffect(() => {
    if (length >= text.length) return;
    const size = 18 + ((length * 7) % 40);
    const timer = setTimeout(() => setLength(Math.min(text.length, length + size)), 160 + ((length * 13) % 420));
    return () => clearTimeout(timer);
  }, [length, text]);
  return { text: text.slice(0, length), streaming: length < text.length, restart: () => setLength(0) };
}

export default function StreamTextDemo() {
  const stream = useFakeStream(answer, 96);
  const [settled, setSettled] = React.useState(false);

  return (
    <Tray className="w-full max-w-lg">
      <TrayHeader>
        <TrayTitle>Plant care</TrayTitle>
        <TrayDescription>{settled ? "Answer ready" : "Writing"}</TrayDescription>
        <TrayAction>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Write the answer again"
            onClick={() => {
              setSettled(false);
              stream.restart();
            }}
          >
            <RotateCcwIcon />
          </Button>
        </TrayAction>
      </TrayHeader>
      <TraySheet className="min-h-44 p-4">
        <StreamText text={stream.text} streaming={stream.streaming} onSettled={() => setSettled(true)} />
      </TraySheet>
    </Tray>
  );
}
