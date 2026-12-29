"use client";

import * as React from "react";
import { SearchInput } from "@/components/ui/search-input";

export default function SearchInputLoading() {
  const [query, setQuery] = React.useState("");
  const [searched, setSearched] = React.useState("");
  const loading = query !== searched;

  React.useEffect(() => {
    const timer = setTimeout(() => setSearched(query), query ? 900 : 0);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="w-full max-w-sm">
      <SearchInput placeholder="Search customers" value={query} onValueChange={setQuery} loading={loading} />
      <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">
        {!query ? "Type to search 4,210 customers." : loading ? "Searching" : `No customer matches “${searched}” yet.`}
      </p>
    </div>
  );
}
