import { cn } from "@/lib/utils"

import { scores, type Paper } from "./data"

/** Paper stays light in both themes. */
const PAPER = "bg-background text-foreground dark:bg-foreground dark:text-background"

/** The front page of one paper: a newspaper with columns, or a magazine with a photo over the whole cover. */
export function FrontPage({ paper, open }: { paper: Paper; open: boolean }) {
  if (paper.cover) {
    return (
      <div className={cn("relative flex h-full flex-col overflow-hidden p-4 shadow-floating ring-1 ring-foreground/15", PAPER)}>
        <img src={paper.cover} alt={paper.alt} className="absolute inset-0 size-full object-cover" />
        <p className={cn("relative", paper.masthead)}>{paper.name}</p>
        <p className="relative mt-2 text-xs">{paper.line}</p>
        <div className={cn("relative mt-auto p-4", PAPER)}>
          <p className="text-xs opacity-70">{paper.headline}</p>
          <blockquote className="mt-1.5 text-xl/6 font-semibold tracking-tight text-balance">{paper.quote}</blockquote>
          <Byline paper={paper} open={open} />
        </div>
      </div>
    )
  }
  return (
    <div className={cn("flex h-full flex-col p-4 shadow-floating ring-1 ring-foreground/15", PAPER)}>
      <p className={cn("text-center", paper.masthead)}>{paper.name}</p>
      <p className="mt-3 border-y border-current/40 py-1 text-center text-[0.7rem]">{paper.line}</p>
      <p className="mt-3 font-serif text-xl/6 font-bold tracking-tight text-balance">{paper.headline}</p>
      {paper.photo ? (
        <img src={paper.photo} alt={paper.alt} className="mt-3 aspect-2/1 w-full object-cover" />
      ) : (
        <dl className="mt-4 space-y-2 font-mono text-xs">
          {scores.map((one, at) => (
            <div key={one.name} className="grid grid-cols-[3.6rem_1fr_1.5rem] items-center gap-2">
              <dt>{one.name}</dt>
              <span aria-hidden className="h-3">
                <span style={{ width: `${one.score}%` }} className={cn("block h-full", at ? "bg-current/25" : "bg-current")} />
              </span>
              <dd className="text-right tabular-nums">{one.score}</dd>
            </div>
          ))}
        </dl>
      )}
      <blockquote className="mt-4 font-serif text-lg/6 text-pretty">{paper.quote}</blockquote>
      <Byline paper={paper} open={open} />
    </div>
  )
}

function Byline({ paper, open }: { paper: Paper; open: boolean }) {
  return (
    <p className="mt-auto flex items-end justify-between gap-3 pt-3 text-xs">
      <span className="opacity-75">{paper.author}</span>
      <a href={paper.href} tabIndex={open ? undefined : -1} className="relative z-2 shrink-0 font-medium underline underline-offset-3 outline-none focus-visible:ring-3 focus-visible:ring-ring">
        Read it
      </a>
    </p>
  )
}
