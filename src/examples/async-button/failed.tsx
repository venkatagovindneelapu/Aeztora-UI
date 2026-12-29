"use client";

import * as React from "react";
import { UploadIcon } from "lucide-react";
import { AsyncButton } from "@/components/ui/async-button";

export default function AsyncButtonFailed() {
  const [problem, setProblem] = React.useState("");
  const tries = React.useRef(0);

  async function upload() {
    setProblem("");
    await new Promise((resolve) => setTimeout(resolve, 1200));
    tries.current += 1;
    if (tries.current % 2) throw new Error("The connection dropped at 82%.");
  }

  return (
    <div className="flex min-h-14 flex-col items-center gap-2">
      <AsyncButton
        variant="outline"
        onAction={upload}
        onFailed={(error) => setProblem((error as Error).message)}
        pendingText="Uploading"
        doneText="Uploaded"
      >
        <UploadIcon data-icon="inline-start" />
        Upload photos
      </AsyncButton>
      <p role="alert" className="text-xs text-muted-foreground">
        {problem}
      </p>
    </div>
  );
}
