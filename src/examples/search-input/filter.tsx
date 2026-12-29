"use client";

import * as React from "react";
import { FileTextIcon } from "lucide-react";
import { SearchInput } from "@/components/ui/search-input";

const files = [
  { name: "Brand guidelines", edited: "2 hours ago" },
  { name: "Budget 2027", edited: "Yesterday" },
  { name: "Launch checklist", edited: "Monday" },
  { name: "Meeting notes, March", edited: "12 March" },
];

export default function SearchInputFilter() {
  const [query, setQuery] = React.useState("b");
  const found = files.filter((file) => file.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="w-full max-w-sm">
      <SearchInput placeholder="Filter files" value={query} onValueChange={setQuery}>
        {query ? (
          <span className="font-normal tabular-nums" aria-live="polite">
            {found.length} of {files.length}
          </span>
        ) : null}
      </SearchInput>
      <ul className="mt-2 h-37">
        {found.map((file) => (
          <li key={file.name} className="flex h-9 items-center gap-2 border-b px-2.5 text-sm last:border-0">
            <FileTextIcon className="size-4 text-muted-foreground" />
            {file.name}
            <span className="ml-auto text-xs text-muted-foreground">{file.edited}</span>
          </li>
        ))}
        {found.length === 0 ? (
          <li className="py-6 text-center text-sm text-muted-foreground">No file is called “{query}”.</li>
        ) : null}
      </ul>
    </div>
  );
}
