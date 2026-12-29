"use client";

import * as React from "react";
import { ReadReceipt, type ReceiptStatus } from "@/components/ui/read-receipt";

const rows: { status: ReceiptStatus; meaning: string }[] = [
  { status: "sending", meaning: "Still on this phone" },
  { status: "sent", meaning: "Our server has it" },
  { status: "delivered", meaning: "It is on their phone" },
  { status: "read", meaning: "They opened the chat" },
];

export default function ReadReceiptStates() {
  const [last, setLast] = React.useState<ReceiptStatus>("failed");

  return (
    <dl className="w-full max-w-xs divide-y rounded-xl border bg-card text-sm">
      {rows.map((row) => (
        <div key={row.status} className="flex h-10 items-center justify-between gap-3 px-3">
          <dt className="text-muted-foreground">{row.meaning}</dt>
          <dd>
            <ReadReceipt status={row.status} label="visible" />
          </dd>
        </div>
      ))}
      <div className="flex h-10 items-center justify-between gap-3 px-3">
        <dt className="text-muted-foreground">No connection</dt>
        <dd>
          <ReadReceipt
            status={last}
            label="visible"
            onRetry={() => {
              setLast("sending");
              setTimeout(() => setLast("sent"), 1200);
            }}
          />
        </dd>
      </div>
    </dl>
  );
}
