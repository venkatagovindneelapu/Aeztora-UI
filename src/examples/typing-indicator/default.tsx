"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TypingIndicator } from "@/components/ui/typing-indicator";
import { facePhoto } from "@/lib/sample-photos";
import { cn } from "@/lib/utils";

// Sample photos. Put your own in their place.
const crew = ["Mira Okafor", "Jonas Keller", "Lien Tran", "Kofi Mensah", "Astrid Holm"].map((name) => ({
  name,
  src: facePhoto(name),
}));

export default function TypingIndicatorDemo() {
  const [typing, setTyping] = React.useState(["Mira Okafor", "Kofi Mensah"]);

  return (
    <div className="flex w-full max-w-sm flex-col overflow-hidden rounded-xl bg-card text-sm shadow-raised ring-1 ring-foreground/10 [--avatar-surface:var(--card)]">
      <div className="flex flex-col gap-3 p-4">
        <p className="w-fit max-w-[85%] rounded-xl bg-secondary px-3 py-2 leading-5.5">
          Which boat are we taking out on Saturday?
        </p>
        <TypingIndicator people={crew.filter((person) => typing.includes(person.name))} />
      </div>
      <div className="flex items-center justify-between gap-3 border-t bg-muted/40 px-4 py-2.5">
        <span className="text-xs text-muted-foreground">Press a face</span>
        <span className="flex gap-1">
          {crew.map((person) => {
            const active = typing.includes(person.name);
            return (
              <button
                key={person.name}
                type="button"
                aria-pressed={active}
                aria-label={`${person.name} is typing`}
                onClick={() =>
                  setTyping((all) => (active ? all.filter((name) => name !== person.name) : [...all, person.name]))
                }
                className="relative flex size-8 items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
              >
                <Avatar
                  size="sm"
                  className={cn("transition duration-200", active ? "outline-2 outline-offset-2 outline-brand" : "opacity-50 grayscale")}
                >
                  <AvatarImage src={person.src} alt="" />
                  <AvatarFallback>{person.name[0]}</AvatarFallback>
                </Avatar>
              </button>
            );
          })}
        </span>
      </div>
    </div>
  );
}
