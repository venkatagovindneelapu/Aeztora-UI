"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export default function ButtonLoading() {
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    if (!saving) return;
    const timer = setTimeout(() => setSaving(false), 1600);
    return () => clearTimeout(timer);
  }, [saving]);

  return (
    <Button disabled={saving} onClick={() => setSaving(true)}>
      {saving ? <Spinner data-icon="inline-start" /> : null}
      {saving ? "Saving" : "Save changes"}
    </Button>
  );
}
