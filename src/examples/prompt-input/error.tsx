"use client";

import * as React from "react";
import { TriangleAlertIcon } from "lucide-react";
import { PromptInput, PromptInputSubmit, PromptInputTextarea, PromptInputToolbar } from "@/components/ui/prompt-input";

export default function PromptInputError() {
  const [failed, setFailed] = React.useState(true);

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <PromptInput
        status={failed ? "error" : "ready"}
        defaultValue="Write release notes for version 4.2"
        onValueChange={() => setFailed(false)}
      >
        <PromptInputTextarea aria-describedby="send-error" />
        <PromptInputToolbar>
          <PromptInputSubmit />
        </PromptInputToolbar>
      </PromptInput>
      {failed ? (
        <p id="send-error" className="flex items-start gap-1.5 px-1 text-sm text-destructive">
          <TriangleAlertIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          The message wasn&apos;t sent. Check your connection and send it again.
        </p>
      ) : null}
    </div>
  );
}
