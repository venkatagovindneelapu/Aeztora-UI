"use client";

import * as React from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";

const link = "https://harbor.studio/s/spring-launch";

export default function InputGroupCopy() {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="share-link">Share link</FieldLabel>
      <InputGroup>
        <InputGroupInput id="share-link" readOnly value={link} onFocus={(event) => event.target.select()} />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            onClick={() => {
              void navigator.clipboard?.writeText(link);
              setCopied(true);
            }}
          >
            {copied ? <CheckIcon className="text-success" /> : <CopyIcon />}
            {copied ? "Copied" : "Copy"}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>Anyone with the link can view this page.</FieldDescription>
    </Field>
  );
}
