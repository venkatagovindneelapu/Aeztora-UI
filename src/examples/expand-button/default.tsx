"use client";

import * as React from "react";
import { ArchiveIcon, ForwardIcon, PrinterIcon, ReplyIcon, StarIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ExpandButton } from "@/components/ui/expand-button";
import { facePhoto } from "@/lib/sample-photos";

const actions = [
  { id: "reply", icon: <ReplyIcon />, words: "Reply", done: "Reply to Perran" },
  { id: "forward", icon: <ForwardIcon />, words: "Forward", done: "Forward to someone" },
  { id: "star", icon: <StarIcon />, words: "Add a star", done: "Starred" },
  { id: "print", icon: <PrinterIcon />, words: "Print", done: "Sent to the printer upstairs" },
  { id: "archive", icon: <ArchiveIcon />, words: "Archive", done: "Moved to the archive" },
];

export default function ExpandButtonDemo() {
  const [note, setNote] = React.useState("Today at 09:12");

  return (
    <article className="w-full max-w-sm rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
      <header className="flex items-center gap-3 p-4 pb-3">
        <Avatar>
          <AvatarImage src={facePhoto("Perran")} alt="" />
          <AvatarFallback>P</AvatarFallback>
        </Avatar>
        <div className="min-w-0 text-sm">
          <p className="font-medium">Perran Trewhella</p>
          <p aria-live="polite" className="text-muted-foreground">
            {note}
          </p>
        </div>
      </header>
      <p className="px-4 pb-4 text-sm text-pretty text-muted-foreground">
        The slipway is free from Thursday noon. Bring the hull in on the morning tide and we can start on the keel.
      </p>
      <footer className="flex gap-1 border-t bg-muted/40 p-2">
        {actions.map((action) => (
          <ExpandButton
            key={action.id}
            variant="ghost"
            icon={action.icon}
            open={action.id === "reply"}
            onClick={() => setNote(action.done)}
          >
            {action.words}
          </ExpandButton>
        ))}
      </footer>
    </article>
  );
}
