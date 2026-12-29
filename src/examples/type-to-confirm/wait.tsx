"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { TypeToConfirm, TypeToConfirmContent, TypeToConfirmTrigger } from "@/components/ui/type-to-confirm";

export default function TypeToConfirmWait() {
  const [closed, setClosed] = React.useState(false);

  return (
    <div className="grid w-full max-w-sm gap-3 border-l-2 border-destructive pl-4 text-sm">
      <div className="grid gap-1" aria-live="polite">
        <h3 className="font-medium">{closed ? "Reading room closed" : "Close the reading room"}</h3>
        <p className="text-pretty text-muted-foreground">
          {closed ? "All 1,860 members got a letter about it." : "Members lose their lists and notes. They get a letter about it."}
        </p>
      </div>
      <TypeToConfirm>
        <TypeToConfirmTrigger disabled={closed} className="justify-self-start" render={<Button variant="destructive" />}>
          Close reading room
        </TypeToConfirmTrigger>
        <TypeToConfirmContent
          title="Close the reading room for 1,860 people?"
          description="There is no way to open it again with the same lists."
          phrase="close it"
          label="Type these two words"
          confirmText="Close for everyone"
          cancelText="Go back"
          wait={8}
          onConfirm={() => setClosed(true)}
        />
      </TypeToConfirm>
    </div>
  );
}
