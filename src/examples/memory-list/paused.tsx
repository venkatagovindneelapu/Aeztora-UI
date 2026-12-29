"use client";

import * as React from "react";
import { MemoryList } from "@/components/ui/memory-list";

export default function MemoryListPaused() {
  const [enabled, setEnabled] = React.useState(false);
  const [memories, setMemories] = React.useState([
    { id: "a", text: "Writes British English, without the Oxford comma" },
    { id: "b", text: "The podcast comes out every second Tuesday" },
  ]);

  return (
    <MemoryList
      className="max-w-md"
      title="What I know about your show"
      memories={memories}
      onMemoriesChange={setMemories}
      enabled={enabled}
      onEnabledChange={setEnabled}
    />
  );
}
