"use client";

import * as React from "react";
import { CreditCardIcon, FileTextIcon, MessageSquareIcon, UserPlusIcon } from "lucide-react";
import { AnimatedList, AnimatedListItem } from "@/components/ui/animated-list";

const events = [
  { icon: CreditCardIcon, title: "Invoice 2041 was paid", text: "Halden Studio, $1,840" },
  { icon: MessageSquareIcon, title: "Ines left a comment", text: "On the spring price list" },
  { icon: UserPlusIcon, title: "Tobias joined the team", text: "Invited by Amara" },
  { icon: FileTextIcon, title: "Contract signed", text: "Orbita, twelve months" },
];

export default function AnimatedListDemo() {
  const [count, setCount] = React.useState(4);

  React.useEffect(() => {
    const timer = setInterval(() => setCount((n) => n + 1), 2200);
    return () => clearInterval(timer);
  }, []);

  const latest = Array.from({ length: count }, (_, i) => count - 1 - i).slice(0, 4);

  return (
    <AnimatedList max={4} aria-label="Recent activity" className="h-70 max-w-sm">
      {latest.map((id) => {
        const event = events[id % events.length];
        return (
          <AnimatedListItem
            key={id}
            className="flex items-center gap-3 rounded-lg bg-card p-2.5 text-sm shadow-raised ring-1 ring-foreground/10"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted">
              <event.icon className="size-4 text-muted-foreground" />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-medium">{event.title}</span>
              <span className="block truncate text-muted-foreground">{event.text}</span>
            </span>
          </AnimatedListItem>
        );
      })}
    </AnimatedList>
  );
}
