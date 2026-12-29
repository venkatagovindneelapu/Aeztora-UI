"use client";

import * as React from "react";
import { CheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function InputWithButton() {
  const [sentTo, setSentTo] = React.useState("");

  return (
    <form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        setSentTo(String(new FormData(event.currentTarget).get("email")));
      }}
    >
      <Field>
        <FieldLabel htmlFor="invite-email">Invite a teammate</FieldLabel>
        <div className="flex gap-2">
          <Input id="invite-email" name="email" type="email" required placeholder="omar@harbor.studio" />
          <Button type="submit">Send invite</Button>
        </div>
        <FieldDescription aria-live="polite">
          {sentTo ? (
            <span className="flex items-center gap-1.5">
              <CheckIcon className="size-4 text-success" />
              Invite sent to {sentTo}
            </span>
          ) : (
            "They can view and comment. You can change this later."
          )}
        </FieldDescription>
      </Field>
    </form>
  );
}
