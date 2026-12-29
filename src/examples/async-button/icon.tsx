"use client";

import * as React from "react";
import { DownloadIcon, RefreshCwIcon } from "lucide-react";
import { AsyncButton } from "@/components/ui/async-button";

const wait = () => new Promise((resolve) => setTimeout(resolve, 1200));

export default function AsyncButtonIcon() {
  const [synced, setSynced] = React.useState(14);

  return (
    <div className="flex items-center gap-2">
      <span className="mr-1 min-w-32 text-right text-sm text-muted-foreground tabular-nums">
        {synced === 0 ? "Synced just now" : `Synced ${synced} min ago`}
      </span>
      <AsyncButton
        size="icon"
        variant="outline"
        aria-label="Sync now"
        pendingText="Syncing"
        doneText="Synced"
        onAction={() => wait().then(() => setSynced(0))}
      >
        <RefreshCwIcon />
      </AsyncButton>
      <AsyncButton
        size="icon"
        variant="outline"
        aria-label="Download report"
        pendingText="Preparing the report"
        doneText="Report downloaded"
        onAction={wait}
      >
        <DownloadIcon />
      </AsyncButton>
    </div>
  );
}
