/** The line at the top of every cell: what it is on the left, one fact on the right. */
export function Caption({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="flex min-h-7 items-center justify-between gap-3">
      <h3 className="font-mono text-[0.6875rem]/4 font-medium tracking-[0.12em] text-muted-foreground uppercase">
        {title}
      </h3>
      {children}
    </div>
  )
}
