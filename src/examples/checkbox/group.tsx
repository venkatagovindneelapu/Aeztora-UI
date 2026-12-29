"use client";

import * as React from "react";
import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";

const files = ["Invoice March.pdf", "Contract signed.pdf", "Floor plan.png"];

export default function CheckboxGroupDemo() {
  const [selected, setSelected] = React.useState(["Contract signed.pdf"]);

  return (
    <CheckboxGroup
      value={selected}
      onValueChange={setSelected}
      allValues={files}
      aria-label="Files to download"
      className="max-w-64 gap-3"
    >
      <Field orientation="horizontal">
        <Checkbox id="all-files" parent />
        <FieldLabel htmlFor="all-files">All files</FieldLabel>
        <span className="text-xs text-muted-foreground tabular-nums">
          {selected.length} of {files.length}
        </span>
      </Field>
      {files.map((file, index) => (
        <Field key={file} orientation="horizontal" className="pl-6">
          <Checkbox id={`file-${index}`} value={file} />
          <FieldLabel htmlFor={`file-${index}`} className="font-normal">
            {file}
          </FieldLabel>
        </Field>
      ))}
    </CheckboxGroup>
  );
}
