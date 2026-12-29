"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

import { pasteHint, readRows, type Draft } from "./data"

/** Takes a list from anywhere and says how many rows it reads before anything is added. */
export function PasteBox({ onAdd, onClose }: { onAdd: (rows: Draft[]) => void; onClose: () => void }) {
  const [text, setText] = React.useState("")
  const rows = readRows(text)
  const half = rows.filter((row) => !row.who).length
  return (
    <div className="border bg-card p-4 shadow-floating">
      <label htmlFor="empty-paste" className="text-sm font-medium">
        One tool per line: what, who, back when
      </label>
      <Textarea id="empty-paste" autoFocus rows={5} value={text} placeholder={pasteHint} onChange={(event) => setText(event.target.value)} className="mt-2 font-mono text-sm" />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <p className="mr-auto text-sm text-muted-foreground" aria-live="polite">
          {rows.length === 0 ? "Copy it from a sheet, a mail or a note" : half ? `${rows.length} rows, ${half} without a person` : `${rows.length} ${rows.length === 1 ? "row" : "rows"} found`}
        </p>
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button disabled={!rows.length} onClick={() => onAdd(rows)}>
          Add {rows.length || ""} {rows.length === 1 ? "row" : "rows"}
        </Button>
      </div>
    </div>
  )
}
