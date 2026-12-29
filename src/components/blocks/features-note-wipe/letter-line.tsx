import { cn } from "@/lib/utils"
import type { Piece } from "./data"

/** Two versions of one row in the same place. The divider only decides which one you see, so nothing on the page moves. */
export function TwoSided({ spoken, written, className }: { spoken: React.ReactNode; written: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative grid px-(--edge)", className)}>
      <div className="col-start-1 row-start-1 min-w-0 [clip-path:inset(-2rem_calc(100%-var(--cut))_-2rem_-3rem)]">{spoken}</div>
      <div className="col-start-1 row-start-1 min-w-0 text-(--paper-ink) [clip-path:inset(-2rem_-3rem_-2rem_var(--cut))]">{written}</div>
    </div>
  )
}

export function LetterLine({ spoken, written, marked }: { spoken: Piece[]; written: Piece[]; marked: string | null }) {
  const draw = (pieces: Piece[], filler: string) =>
    pieces.map((piece, index) =>
      typeof piece === "string" ? (
        piece
      ) : (
        <mark key={index} className={cn("bg-transparent text-inherit transition-colors duration-200", piece.mark === "filler" && filler, marked === piece.mark && "bg-brand/30")}>
          {piece.text}
        </mark>
      )
    )

  return (
    <TwoSided
      className="py-2"
      spoken={<p className="font-mono text-[0.8125rem] leading-6 text-muted-foreground sm:text-[0.9375rem] sm:leading-7">{draw(spoken, "line-through decoration-muted-foreground/60")}</p>}
      written={<p className="font-heading text-base leading-6 sm:text-xl sm:leading-8">{draw(written, "")}</p>}
    />
  )
}
