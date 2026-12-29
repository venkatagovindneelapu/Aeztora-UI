"use client";

import { AsyncButton } from "@/components/ui/async-button";

const save = () => new Promise((resolve) => setTimeout(resolve, 1500));

export default function AsyncButtonDemo() {
  return (
    <AsyncButton onAction={save} pendingText="Saving" doneText="Saved">
      Save changes
    </AsyncButton>
  );
}
