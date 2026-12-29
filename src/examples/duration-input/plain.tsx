"use client";

import { DurationInput } from "@/components/ui/duration-input";

export default function DurationInputPlain() {
  return (
    <div className="grid w-full max-w-xs gap-4">
      <DurationInput label="Bake for" defaultValue={45} blocks={false} quick={[]} />
      <DurationInput label="Then let it rest" defaultValue={90} blocks={false} quick={[10, 20]} />
    </div>
  );
}
