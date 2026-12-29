"use client";

import * as React from "react";
import { CheckCheckIcon, PinIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConversationList, ConversationRow } from "@/components/ui/conversation-row";
import { facePhoto } from "@/lib/sample-photos";

const chats = [
  { id: "ada", name: "Ada Lindqvist", time: "11:48", unread: 3, presence: "online" as const, text: "The gallery said yes to all six prints!" },
  { id: "tomas", name: "Tomas Rehak", time: "11:20", from: "You", presence: "away" as const, text: "Then we meet at the side entrance." },
  { id: "crew", name: "Hanging crew", time: "10:05", unread: 12, muted: true, from: "Imani", text: "who has the long ladder" },
  { id: "oona", name: "Oona Salo", time: "Mon", text: "Frames arrive on Thursday, before two." },
];

export default function ConversationRowDemo() {
  const [open, setOpen] = React.useState("tomas");
  const [read, setRead] = React.useState<string[]>([]);
  const [pinned, setPinned] = React.useState(["oona"]);

  const flip = (list: string[], id: string) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);

  return (
    <div className="w-full max-w-sm rounded-xl border bg-card p-1 shadow-raised">
      <ConversationList
        aria-label="Chats"
        value={open}
        onValueChange={(id) => {
          setOpen(id);
          setRead((all) => [...all, id]);
        }}
      >
        {chats.map(({ id, text, unread = 0, ...chat }) => (
          <ConversationRow
            key={id}
            value={id}
            src={facePhoto(chat.name)}
            icon={id === "crew" ? "HC" : undefined}
            unread={read.includes(id) ? 0 : unread}
            pinned={pinned.includes(id)}
            actions={
              <>
                <Button
                  size="icon-xs"
                  variant="ghost"
                  aria-label={`Mark ${chat.name} as read`}
                  onClick={() => setRead((all) => [...all, id])}
                >
                  <CheckCheckIcon />
                </Button>
                <Button
                  size="icon-xs"
                  variant="ghost"
                  aria-pressed={pinned.includes(id)}
                  aria-label={`Pin ${chat.name}`}
                  onClick={() => setPinned((all) => flip(all, id))}
                >
                  <PinIcon />
                </Button>
              </>
            }
            {...chat}
          >
            {text}
          </ConversationRow>
        ))}
      </ConversationList>
    </div>
  );
}
