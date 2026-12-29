"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

const LIMIT = 80;

export default function TextareaSoftLimit() {
  const [text, setText] = React.useState(
    "The spring update is live: faster search, shared folders and a calmer home page for every team.",
  );

  return (
    <div className="grid w-full max-w-sm gap-3">
      <Field data-invalid={text.length > LIMIT}>
        <FieldLabel htmlFor="announcement">Announcement</FieldLabel>
        <Textarea
          id="announcement"
          showCount
          softLimit
          maxLength={LIMIT}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </Field>
      <Button className="justify-self-start" disabled={!text || text.length > LIMIT}>
        Post announcement
      </Button>
    </div>
  );
}
