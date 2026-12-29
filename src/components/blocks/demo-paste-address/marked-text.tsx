"use client"

import * as React from "react"
import type { Piece } from "./read-address"

const type = "col-start-1 row-start-1 min-h-72 w-full p-5 text-lg leading-9 break-words whitespace-pre-wrap sm:p-7 sm:text-xl sm:leading-10"

/** A plain text field. Behind it lies the same text with a mark under every piece that was found. */
export function MarkedText({ text, pieces, onText }: { text: string; pieces: Piece[]; onText: (text: string) => void }) {
  return (
    <div className="grid bg-card focus-within:ring-3 focus-within:ring-ring/50">
      <div aria-hidden className={`${type} text-transparent`}>
        {pieces.map((piece, i) => (
          <React.Fragment key={piece.start}>
            {text.slice(pieces[i - 1]?.end ?? 0, piece.start)}
            <mark data-piece={piece.kind} className="border-b-2 border-brand bg-brand/12 py-1 text-transparent">
              {piece.value}
            </mark>
          </React.Fragment>
        ))}
        {text.slice(pieces.at(-1)?.end ?? 0)}{" "}
      </div>
      <textarea aria-label="Text with an address in it" value={text} spellCheck={false} onChange={(event) => onText(event.target.value)} placeholder="Paste a mail, a message or a form here." className={`${type} resize-none overflow-hidden bg-transparent outline-none placeholder:text-muted-foreground`} />
    </div>
  )
}
