"use client";

import * as React from "react";
import { FileTextIcon, TableIcon, XIcon } from "lucide-react";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";

const start = [
  { name: "tenancy-agreement.pdf", detail: "PDF · 2.4 MB", icon: <FileTextIcon /> },
  { name: "meter-readings.csv", detail: "CSV · 18 KB", icon: <TableIcon /> },
];

export default function AttachmentDemo() {
  const [files, setFiles] = React.useState(start);

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      {files.map((file) => (
        <Attachment key={file.name} className="w-full">
          <AttachmentMedia>{file.icon}</AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{file.name}</AttachmentTitle>
            <AttachmentDescription>{file.detail}</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label={`Remove ${file.name}`} onClick={() => setFiles(files.filter((item) => item !== file))}>
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      ))}
    </div>
  );
}
