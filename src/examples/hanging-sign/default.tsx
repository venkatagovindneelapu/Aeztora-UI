"use client";

import * as React from "react";
import { HangingSign } from "@/components/ui/hanging-sign";
import { Switch } from "@/components/ui/switch";

export default function HangingSignDemo() {
  const [open, setOpen] = React.useState(true);

  return (
    <div className="flex w-full max-w-md flex-col items-center border bg-muted/40 pt-6">
      <HangingSign
        turned={!open}
        drop={56}
        signClassName="flex w-64 flex-col items-center px-6 pt-4 pb-5 text-center"
        back={<><span className="font-heading text-6xl leading-none font-semibold tracking-tighter">Closed</span><span className="mt-2 text-sm text-muted-foreground">Back on Wednesday at seven</span></>}
      >
        <span className="font-heading text-6xl leading-none font-semibold tracking-tighter">Open</span>
        <span className="mt-2 text-sm text-muted-foreground">Bread is still warm</span>
      </HangingSign>
      <label className="mt-8 flex w-full cursor-pointer items-center justify-between border-t bg-background px-4 py-3 text-sm">
        <span><span className="font-medium">Take orders</span> <span className="text-muted-foreground">for today</span></span>
        <Switch checked={open} onCheckedChange={setOpen} />
      </label>
    </div>
  );
}
