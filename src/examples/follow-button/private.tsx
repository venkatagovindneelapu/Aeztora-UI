"use client";

import * as React from "react";
import { LockIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { FollowButton, type FollowState } from "@/components/ui/follow-button";
import { facePhoto } from "@/lib/sample-photos";

export default function FollowButtonPrivate() {
  const [state, setState] = React.useState<FollowState>("requested");
  const notes = {
    none: "Only people she approves can see her sketchbooks.",
    requested: "Waiting for Saoirse to answer. She was told a moment ago.",
    following: "Saoirse said yes. You can see all 31 sketchbooks.",
  };

  return (
    <div className="w-full max-w-xs rounded-xl bg-card p-4 text-center shadow-raised ring-1 ring-foreground/10">
      <Avatar size="xl" className="mx-auto">
        <AvatarImage src={facePhoto("Saoirse")} alt="" />
        <AvatarFallback>S</AvatarFallback>
      </Avatar>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-sm font-medium">
        Saoirse Keane
        <LockIcon className="size-3.5 text-muted-foreground" aria-label="Private account" />
      </p>
      <p aria-live="polite" className="mt-1 min-h-10 text-sm text-pretty text-muted-foreground">
        {notes[state]}
      </p>
      <div className="mt-3 flex justify-center gap-2">
        <FollowButton approval name="Saoirse Keane" value={state} onValueChange={setState} />
        {/* Stands in for the other person's answer. */}
        <Button variant="ghost" disabled={state !== "requested"} onClick={() => setState("following")}>
          Let her say yes
        </Button>
      </div>
    </div>
  );
}
