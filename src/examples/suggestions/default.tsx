"use client";

import * as React from "react";
import { PromptInput, PromptInputSubmit, PromptInputTextarea, PromptInputToolbar } from "@/components/ui/prompt-input";
import { Suggestion, Suggestions } from "@/components/ui/suggestions";

export default function SuggestionsDemo() {
  const [text, setText] = React.useState("");

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <PromptInput value={text} onValueChange={setText}>
        <PromptInputTextarea placeholder="Ask about your trip" />
        <PromptInputToolbar>
          <PromptInputSubmit />
        </PromptInputToolbar>
      </PromptInput>
      <Suggestions aria-label="Prompt ideas" onPick={setText}>
        <Suggestion>Plan three days in Porto</Suggestion>
        <Suggestion>What fits in a cabin bag?</Suggestion>
        <Suggestion>Trains after 6pm</Suggestion>
      </Suggestions>
    </div>
  );
}
