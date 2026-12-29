import { InboxIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DotField } from "@/components/ui/dot-field";

export default function DotFieldEmpty() {
  return (
    <div className="relative flex h-80 w-full max-w-xl items-center justify-center overflow-hidden rounded-xl border bg-card">
      <DotField tone="foreground" react="light" base={0.1} wave={0.35} strength={0.7} />
      <div className="relative flex w-72 flex-col items-center rounded-xl border bg-card px-6 py-7 text-center shadow-raised">
        <InboxIcon aria-hidden className="size-6 text-muted-foreground" />
        <p className="mt-3 font-medium">No requests yet</p>
        <p className="mt-1 text-sm text-muted-foreground">Share your form and the first one lands here.</p>
        <Button variant="outline" className="mt-4">Copy the link</Button>
      </div>
    </div>
  );
}
