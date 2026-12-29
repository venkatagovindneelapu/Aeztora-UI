"use client"

import { pieces, type Tag } from "./data"

const longest = Math.max(...pieces.map((piece) => piece.minutes))

/** One column per piece, as tall as it takes long to read. */
export function Marks({ tag, open, onOpen }: { tag: Tag | null; open: number | null; onOpen: (index: number) => void }) {
  return (
    <div>
      <ol aria-label="Every piece, oldest first" className="flex h-40 items-end gap-px sm:h-56 sm:gap-1">
        {pieces.map((piece, index) => {
          const lit = !tag || piece.tags.includes(tag)
          return (
            <li key={piece.title} className="h-full min-w-0 flex-1">
              <button
                type="button"
                aria-label={`${piece.title}, ${piece.month} ${piece.year}, ${piece.minutes} minutes`}
                aria-pressed={open === index}
                onClick={() => onOpen(index)}
                className="group flex size-full cursor-pointer items-end outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span
                  style={{ height: `${(piece.minutes / longest) * 100}%` }}
                  className={`block w-full origin-bottom transition-[scale,background-color] duration-500 ease-out motion-reduce:transition-none ${open === index ? "bg-foreground" : lit ? (tag ? "bg-brand group-hover:bg-brand/75" : "bg-foreground/45 group-hover:bg-foreground/70") : "scale-y-[0.18] bg-foreground/20 group-hover:bg-foreground/40"}`}
                />
              </button>
            </li>
          )
        })}
      </ol>
      <div aria-hidden className="flex gap-px border-t border-foreground/40 pt-2 sm:gap-1">
        {pieces.map((piece, index) => (
          <span key={piece.title} className="min-w-0 flex-1 font-mono text-xs whitespace-nowrap text-muted-foreground">
            {piece.year !== pieces[index - 1]?.year && (
              <>
                <span className="sm:hidden">{piece.year % 2 === 0 ? piece.year : ""}</span>
                <span className="max-sm:hidden">{piece.year}</span>
              </>
            )}
          </span>
        ))}
      </div>
    </div>
  )
}
