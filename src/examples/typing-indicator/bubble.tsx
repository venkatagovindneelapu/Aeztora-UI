"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { TypingIndicator } from "@/components/ui/typing-indicator";
import { facePhoto } from "@/lib/sample-photos";

const answers = [
  "Yes. The key is with the neighbour at number 12.",
  "Ring twice, she is a little deaf.",
  "And say hello to the dog. His name is Bruno.",
];

export default function TypingIndicatorBubble() {
  const [count, setCount] = React.useState(1);
  const [typing, setTyping] = React.useState(true);

  const receive = () => {
    if (!typing) return setTyping(true);
    setTyping(false);
    setCount((all) => (all === answers.length ? 1 : all + 1));
  };

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 text-sm">
      <div className="flex min-h-52 flex-col justify-end gap-2">
        <p className="w-fit max-w-[80%] self-end rounded-xl bg-primary px-3 py-2 leading-5.5 text-primary-foreground">
          We land at six. Can we still get in?
        </p>
        {answers.slice(0, count).map((answer) => (
          <p key={answer} className="ml-10 w-fit max-w-[80%] rounded-xl bg-secondary px-3 py-2 leading-5.5">
            {answer}
          </p>
        ))}
        <TypingIndicator
          variant="bubble"
          keepSpace={false}
          people={typing ? [{ name: "Petra Lund", src: facePhoto("Petra Lund") }] : []}
        />
      </div>
      <Button variant="outline" size="sm" className="self-start" onClick={receive}>
        {typing ? "Finish the message" : "Start typing again"}
      </Button>
    </div>
  );
}
