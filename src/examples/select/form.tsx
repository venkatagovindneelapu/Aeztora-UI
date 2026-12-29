"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const reasons = [
  { value: "damaged", label: "It arrived damaged" },
  { value: "wrong", label: "Wrong item" },
  { value: "late", label: "It came too late" },
  { value: "other", label: "Something else" },
];

export default function SelectForm() {
  const [reason, setReason] = React.useState<string | null>(null);
  const [sent, setSent] = React.useState(false);
  const missing = sent && !reason;

  return (
    <form
      className="flex w-full max-w-72 flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <Field data-invalid={missing}>
        <FieldLabel htmlFor="reason">Reason for return</FieldLabel>
        <Select items={reasons} name="reason" value={reason} onValueChange={setReason}>
          <SelectTrigger id="reason" aria-invalid={missing}>
            <SelectValue placeholder="Choose one" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {reasons.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        {missing ? (
          <FieldError>Choose a reason to continue.</FieldError>
        ) : (
          <FieldDescription>We use this to pick the right refund.</FieldDescription>
        )}
      </Field>
      <Button type="submit">Start return</Button>
    </form>
  );
}
