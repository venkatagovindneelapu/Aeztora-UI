"use client";

import * as React from "react";
import { CheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Confetti } from "@/components/ui/confetti";

export default function ConfettiDemo() {
  const [paid, setPaid] = React.useState(0);
  const done = paid > 0;

  return (
    <div className="w-full max-w-sm border bg-card p-5 shadow-raised">
      <p className="text-sm text-muted-foreground">Invoice 0412, Halden bakery</p>
      <p className="mt-1 font-heading text-5xl font-semibold tracking-tighter tabular-nums">$3,480</p>
      <dl className="mt-4 divide-y border-y text-sm">
        <div className="flex justify-between py-2"><dt className="text-muted-foreground">Sent</dt><dd>2 May</dd></div>
        <div className="flex justify-between py-2"><dt className="text-muted-foreground">Status</dt><dd aria-live="polite" className={done ? "font-medium text-success" : ""}>{done ? "Paid, 19 days early" : "Waiting"}</dd></div>
      </dl>
      <div className="mt-4 flex items-center gap-2">
        <Confetti fire={paid} className="flex-1">
          <Button className="w-full" onClick={() => setPaid(paid + 1)}>
            {done ? <CheckIcon data-icon="inline-start" /> : null}
            {done ? "Paid. Once more?" : "Mark as paid"}
          </Button>
        </Confetti>
        <Button variant="outline" disabled={!done} onClick={() => setPaid(0)}>Undo</Button>
      </div>
    </div>
  );
}
