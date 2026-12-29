import { cn } from "@/lib/utils"

/** The time between two messages. One line is one day in which nobody wrote. */
export function Silence({ days, squeezed, calm }: { days: number; squeezed: boolean; calm: boolean }) {
  const quiet = days - 1
  if (quiet < 1) return <div className="h-3" />
  const long = quiet > 10
  return (
    <div
      style={{ height: squeezed ? 36 : quiet * 13 + 24 }}
      className={cn("relative flex items-center justify-center overflow-hidden", !calm && "transition-[height] duration-500 ease-[cubic-bezier(.3,.8,.3,1)]")}
    >
      <div aria-hidden className={cn("absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col items-center gap-3 transition-opacity", squeezed && "opacity-0")}>
        {Array.from({ length: quiet }, (_, index) => (
          <span key={index} className={cn("h-px bg-foreground/35", (index + 1) % 7 === 0 ? "w-14" : "w-6")} />
        ))}
      </div>
      <p className={cn("relative bg-background px-3 py-1 text-center tabular-nums", long && !squeezed ? "font-heading text-3xl font-semibold tracking-tight" : "text-sm text-muted-foreground")}>
        {quiet === 1 ? "1 quiet day" : `${quiet} quiet days`}
      </p>
    </div>
  )
}
