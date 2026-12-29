"use client";

import * as React from "react";
import { FileList, type FileListItem } from "@/components/ui/file-list";

const start: FileListItem[] = [
  { id: "a", name: "Site survey.pdf", size: 3_400_000, changed: "2027-05-17", progress: 100 },
  { id: "b", name: "Roof, north side.mov", size: 212_000_000, changed: "2027-05-17", progress: 38 },
  { id: "c", name: "Measurements.xlsx", size: 96_000, changed: "2027-05-17", error: "The connection was lost" },
];

export default function FileListUploads() {
  const [files, setFiles] = React.useState(start);
  const busy = files.some((file) => !file.error && (file.progress ?? 100) < 100);

  React.useEffect(() => {
    if (!busy) return;
    const timer = window.setInterval(() => setFiles((now) => now.map((file) => (file.error || file.progress === undefined ? file : { ...file, progress: Math.min(100, file.progress + 4) }))), 500);
    return () => window.clearInterval(timer);
  }, [busy]);

  return (
    <FileList
      label="Files on their way"
      files={files}
      selectable={false}
      showSpace={false}
      onRetry={(file) => setFiles((now) => now.map((other) => (other.id === file.id ? { ...other, error: undefined, progress: 0 } : other)))}
      className="max-w-lg"
    />
  );
}
