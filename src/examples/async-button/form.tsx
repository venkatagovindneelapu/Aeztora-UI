"use client";

import * as React from "react";
import { AsyncButton, type AsyncStatus } from "@/components/ui/async-button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function AsyncButtonForm() {
  const [status, setStatus] = React.useState<AsyncStatus>("idle");

  async function join(event: React.FormEvent) {
    event.preventDefault();
    setStatus("pending");
    await new Promise((resolve) => setTimeout(resolve, 1400));
    setStatus("done");
  }

  return (
    <form onSubmit={join} onChange={() => setStatus("idle")} className="w-full max-w-sm">
      <Field>
        <FieldLabel htmlFor="updates-email">Get product updates</FieldLabel>
        <div className="flex gap-2">
          <Input id="updates-email" type="email" required placeholder="you@company.com" className="flex-1" />
          <AsyncButton type="submit" status={status} pendingText="Joining" doneText="You're in">
            Join
          </AsyncButton>
        </div>
      </Field>
    </form>
  );
}
