"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function FieldDemo() {
  return (
    <form className="w-full max-w-sm" onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="team-name">Team name</FieldLabel>
          <Input id="team-name" defaultValue="Harbor Studio" />
        </Field>
        <Field>
          <FieldLabel htmlFor="team-email">Billing email</FieldLabel>
          <Input id="team-email" type="email" placeholder="accounts@harbor.studio" />
          <FieldDescription>Invoices and receipts go here.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="team-about" optional>
            About
          </FieldLabel>
          <Textarea id="team-about" placeholder="What does your team make?" />
        </Field>
        <Field orientation="horizontal">
          <Button type="submit">Save changes</Button>
          <Button type="button" variant="ghost">
            Cancel
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
