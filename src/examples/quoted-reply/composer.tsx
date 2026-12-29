"use client";

import * as React from "react";
import { ReplyIcon, SendHorizontalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuotedReply } from "@/components/ui/quoted-reply";
import { Textarea } from "@/components/ui/textarea";

export default function QuotedReplyComposer() {
  const [replying, setReplying] = React.useState(true);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 text-sm">
      <div className="flex items-center gap-2">
        <p className="rounded-xl bg-secondary px-3 py-2 leading-5.5">
          Two tickets left for the late show. Do we take them?
        </p>
        <Button variant="ghost" size="icon" aria-label="Reply to Camille" onClick={() => setReplying(true)}>
          <ReplyIcon />
        </Button>
      </div>
      <div className="flex flex-col gap-1 rounded-xl bg-muted p-1 ring-1 ring-foreground/5">
        {replying ? (
          <QuotedReply author="Camille" label="Replying to" onDismiss={() => setReplying(false)} className="bg-transparent">
            Two tickets left for the late show. Do we take them?
          </QuotedReply>
        ) : null}
        <div className="flex items-end gap-1 rounded-lg bg-card p-1.5 shadow-raised ring-1 ring-foreground/10">
          <Textarea
            aria-label="Message"
            rows={1}
            defaultValue="Yes, both. I will pick them up."
            className="min-h-8 resize-none border-0 bg-transparent py-1.5 shadow-none focus-visible:ring-0 dark:bg-transparent"
          />
          <Button size="icon" aria-label="Send">
            <SendHorizontalIcon />
          </Button>
        </div>
      </div>
    </div>
  );
}
