"use client";

import * as React from "react";
import { SendHorizontalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ReadReceipt, type ReceiptStatus } from "@/components/ui/read-receipt";

const start: { id: number; text: string; status: ReceiptStatus }[] = [
  { id: 1, text: "The surveyor comes on Tuesday at ten.", status: "read" },
  { id: 2, text: "Can you leave the cellar door open for her?", status: "delivered" },
];

// How a real message travels. Your server sends these.
const journey: [ReceiptStatus, number][] = [
  ["sent", 700],
  ["delivered", 1500],
  ["read", 2900],
];

export default function ReadReceiptDemo() {
  const [messages, setMessages] = React.useState(start);
  const [text, setText] = React.useState("The key is under the blue pot.");
  const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const send = (event: React.FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;
    const id = messages[messages.length - 1].id + 1;
    setMessages((all) => [...all, { id, text, status: "sending" as const }].slice(-3));
    setText("");
    for (const [status, after] of journey)
      timers.current.push(
        setTimeout(() => {
          setMessages((all) =>
            all.map((message) => (message.id === id || (status === "read" && message.id < id) ? { ...message, status } : message)),
          );
        }, after),
      );
  };

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 text-sm">
      <div className="flex min-h-40 flex-col justify-end gap-1.5">
        {messages.map((message) => (
          <div
            key={message.id}
            className="flex w-fit max-w-[88%] flex-wrap items-end justify-end gap-x-2.5 self-end rounded-xl bg-secondary py-1.5 pr-2 pl-3"
          >
            <p className="mr-auto leading-5.5">{message.text}</p>
            <ReadReceipt status={message.status} time="10:26" />
          </div>
        ))}
      </div>
      <form onSubmit={send} className="flex gap-2">
        <Input value={text} onChange={(event) => setText(event.target.value)} aria-label="Message" placeholder="Write to Ines" />
        <Button type="submit" size="icon" aria-label="Send">
          <SendHorizontalIcon />
        </Button>
      </form>
    </div>
  );
}
