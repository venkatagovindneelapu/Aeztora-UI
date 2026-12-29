"use client";

import * as React from "react";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const total = 184;

export default function NativeSelectPagination() {
  const [rows, setRows] = React.useState("25");

  return (
    <div className="flex w-full max-w-md flex-wrap items-center justify-between gap-3 text-sm">
      <span className="text-muted-foreground tabular-nums">
        1 to {rows} of {total} orders
      </span>
      <div className="flex items-center gap-2">
        <label htmlFor="rows" className="text-muted-foreground">
          Rows per page
        </label>
        <NativeSelect id="rows" size="sm" value={rows} onChange={(event) => setRows(event.target.value)}>
          <NativeSelectOption>10</NativeSelectOption>
          <NativeSelectOption>25</NativeSelectOption>
          <NativeSelectOption>50</NativeSelectOption>
          <NativeSelectOption>100</NativeSelectOption>
        </NativeSelect>
      </div>
    </div>
  );
}
