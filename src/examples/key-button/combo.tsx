"use client";

import * as React from "react";
import { SendIcon } from "lucide-react";
import { KeyButton } from "@/components/ui/key-button";
import { Textarea } from "@/components/ui/textarea";

export default function KeyButtonCombo() {
  const [text, setText] = React.useState("Tide is in at 14:20. I will be at the slipway from two.");
  const [sent, setSent] = React.useState("");

  return (
    <div className="grid w-full max-w-sm gap-2">
      <Textarea aria-label="Message" value={text} rows={3} onChange={(event) => setText(event.target.value)} />
      <div className="flex items-center justify-between gap-3">
        <p aria-live="polite" className="min-w-0 truncate text-sm text-muted-foreground">
          {sent ? `Sent: ${sent}` : "Write, then press the keys"}
        </p>
        <KeyButton
          shortcut="mod+enter"
          whileTyping
          variant="primary"
          disabled={!text.trim()}
          onClick={() => {
            setSent(text);
            setText("");
          }}
        >
          <SendIcon />
          Send
        </KeyButton>
      </div>
    </div>
  );
}
