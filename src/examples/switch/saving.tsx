"use client";

import * as React from "react";
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";

export default function SwitchSaving() {
  const [published, setPublished] = React.useState(false);
  const [saving, setSaving] = React.useState(false);

  async function change(next: boolean) {
    setPublished(next);
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setSaving(false);
  }

  return (
    <Field orientation="horizontal" className="max-w-xs">
      <FieldContent>
        <FieldLabel htmlFor="published">Public page</FieldLabel>
        <FieldDescription>
          {saving ? "Saving" : published ? "Anyone with the link can read it." : "Only your team can read it."}
        </FieldDescription>
      </FieldContent>
      {saving ? <Spinner className="mt-0.5 text-muted-foreground" /> : null}
      <Switch id="published" checked={published} onCheckedChange={change} readOnly={saving} />
    </Field>
  );
}
