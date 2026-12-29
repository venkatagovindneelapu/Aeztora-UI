"use client";

import * as React from "react";
import { BellIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";

const messages = [
  { id: 1, who: "Mei Tanaka", what: "asked you to review Checkout copy", when: "4 min" },
  { id: 2, who: "Pavel Novak", what: "replied to your note on pricing", when: "1 h" },
  { id: 3, who: "Release 2.8", what: "went live on all regions", when: "Tue" },
];

export default function PopoverNotifications() {
  const [unread, setUnread] = React.useState([1, 2]);

  return (
    <Popover>
      <PopoverTrigger
        render={<Button variant="outline" size="icon" className="relative" />}
        aria-label={`Notifications, ${unread.length} unread`}
      >
        <BellIcon />
        {unread.length ? (
          <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-brand ring-2 ring-background" />
        ) : null}
      </PopoverTrigger>
      <PopoverContent className="w-80 gap-1 rounded-xl bg-muted p-1">
        <div className="flex h-9 items-center justify-between pr-1 pl-3">
          <PopoverTitle>Notifications</PopoverTitle>
          <Button variant="ghost" size="xs" disabled={!unread.length} onClick={() => setUnread([])}>
            Mark all as read
          </Button>
        </div>
        <ul className="divide-y rounded-lg bg-card shadow-raised ring-1 ring-foreground/10">
          {messages.map((message) => (
            <li key={message.id} className="flex items-start gap-3 px-3 py-2.5">
              <p className="min-w-0 flex-1 text-muted-foreground">
                <span className="font-medium text-foreground">{message.who}</span> {message.what}
              </p>
              <span className="text-xs leading-5 whitespace-nowrap text-muted-foreground">{message.when}</span>
              <span className="flex h-5 w-1.5 items-center">
                {unread.includes(message.id) ? (
                  <span role="img" aria-label="Unread" className="size-1.5 rounded-full bg-brand" />
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
