"use client";

import * as React from "react";
import { RefreshCwIcon } from "lucide-react";
import { AnswerFeedback, type AnswerFeedbackValue } from "@/components/ui/answer-feedback";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";

const answers = [
  "Fold the paper in half twice, open it, and bring the four corners to the middle. That is the base for the boat.",
  "Start with a square. Fold both diagonals, open it again, then fold every corner to the point where the lines cross.",
];

export default function AnswerFeedbackInline() {
  const [at, setAt] = React.useState(0);
  const [last, setLast] = React.useState<AnswerFeedbackValue>();

  return (
    <div className="w-full max-w-lg border bg-card p-4 shadow-raised">
      <p className="mb-2 min-h-12 text-sm/relaxed">{answers[at]}</p>
      <AnswerFeedback
        key={at}
        badReasons={["I got lost", "Wrong shape", "Needs a picture"]}
        goodReasons={["Easy to follow", "It worked"]}
        onSubmit={setLast}
      >
        <CopyButton value={answers[at]} size="icon" />
        <Button variant="ghost" size="icon" aria-label="Write another answer" onClick={() => setAt(1 - at)}>
          <RefreshCwIcon />
        </Button>
        <span aria-hidden className="mx-1 h-4 w-px bg-border" />
      </AnswerFeedback>
      {last ? <p className="mt-3 border-t pt-3 font-mono text-xs text-muted-foreground">{JSON.stringify(last)}</p> : null}
    </div>
  );
}
