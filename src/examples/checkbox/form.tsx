"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldContent, FieldError, FieldLabel } from "@/components/ui/field";

export default function CheckboxForm() {
  const [agreed, setAgreed] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const missing = sent && !agreed;

  return (
    <form
      className="flex w-full max-w-xs flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <Field orientation="horizontal" data-invalid={missing}>
        <Checkbox id="terms" checked={agreed} onCheckedChange={setAgreed} aria-invalid={missing} />
        <FieldContent>
          <FieldLabel htmlFor="terms">I have read the house rules</FieldLabel>
          {missing ? <FieldError>Tick the box to finish booking.</FieldError> : null}
        </FieldContent>
      </Field>
      <Button type="submit">Book the studio</Button>
    </form>
  );
}
