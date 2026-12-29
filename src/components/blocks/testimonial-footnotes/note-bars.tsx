import { cn } from "@/lib/utils"

/** Small bars behind a footnote. The ones after the change are in ink. */
export function NoteBars({ bars, since, on }: { bars: number[]; since: number; on: boolean }) {
  const most = Math.max(...bars)
  return (
    <span aria-hidden className="flex h-10 items-end gap-[3px]">
      {bars.map((bar, at) => (
        <span
          key={at}
          style={{ height: `${Math.max(4, (bar / most) * 100)}%`, transitionDelay: `${at * 18}ms` }}
          className={cn(
            "w-2 transition-colors duration-200 motion-reduce:transition-none",
            at < bars.length - since ? "bg-foreground/20" : on ? "bg-brand" : "bg-foreground/70"
          )}
        />
      ))}
    </span>
  )
}
