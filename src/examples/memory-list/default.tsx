"use client";

import * as React from "react";
import { MemoryList, type Memory } from "@/components/ui/memory-list";

const start: Memory[] = [
  { id: "1", text: "Cooks for two, one of them does not eat nuts", source: "From a chat on 3 December" },
  { id: "2", text: "Has a gas hob and no oven until February", source: "From a chat on 11 December" },
  { id: "3", text: "Likes recipes with weights, not cups", source: "You told me on 19 November" },
];

export default function MemoryListDemo() {
  const [memories, setMemories] = React.useState(start);
  const [enabled, setEnabled] = React.useState(true);

  return <MemoryList className="max-w-md" memories={memories} onMemoriesChange={setMemories} enabled={enabled} onEnabledChange={setEnabled} />;
}
