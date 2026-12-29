"use client";

import { CopyButton } from "@/components/ui/copy-button";

const rows = [
  ["Plan", "Seats", "Price"],
  ["Starter", "3", "$0"],
  ["Team", "10", "$49"],
];

function toMarkdown() {
  const [head, ...body] = rows.map((row) => `| ${row.join(" | ")} |`);
  return [head, "| --- | --- | --- |", ...body].join("\n");
}

export default function CopyButtonLazy() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <CopyButton variant="outline" value={toMarkdown} copiedText="Table copied">
        Copy as Markdown
      </CopyButton>
      <CopyButton variant="outline" value={() => JSON.stringify(rows)} copiedText="Table copied">
        Copy as JSON
      </CopyButton>
    </div>
  );
}
