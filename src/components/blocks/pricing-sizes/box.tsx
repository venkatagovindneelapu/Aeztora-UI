import { cn } from "@/lib/utils"

import { boxPhoto, type Size } from "./data"

/** The outline of the box in the photo, so it stands free without its background. */
const OUTLINE = "polygon(0.4% 3%, 64% 0.4%, 71% 0.4%, 99.3% 5.6%, 99.8% 91.4%, 27.4% 99.7%, 1.5% 83%)"

/** One box with its measures. All boxes share the same photo and the same scale. */
export function Box({ size, largest, active }: { size: Size; largest: number; active: boolean }) {
  return (
    <span className="relative block" style={{ width: `${(size.width / largest) * 100}%` }}>
      <span className={cn("mb-2 flex items-center gap-1.5 text-xs tabular-nums transition-colors", active ? "text-foreground" : "text-muted-foreground")}>
        <span className="h-2 border-l border-current" />
        <span className="flex-1 border-t border-current" />
        <span className="whitespace-nowrap">{size.width} cm</span>
        <span className="flex-1 border-t border-current" />
        <span className="h-2 border-l border-current" />
      </span>
      <span
        className={cn("relative block aspect-[718/638] w-full overflow-hidden transition-[translate,opacity] duration-300 ease-out motion-reduce:transition-none", active ? "-translate-y-2" : "opacity-55 group-hover:opacity-80")}
        style={{ clipPath: OUTLINE }}
      >
        <img src={boxPhoto} alt="" className="absolute top-[-27.1%] left-[-38.7%] w-[167.1%] max-w-none" />
      </span>
      {/* The shadow on the floor. It gets thinner when the box is lifted. */}
      <span className={cn("absolute bottom-0 left-[4%] -z-1 h-1.5 w-[94%] bg-foreground/25 blur-xs transition-opacity motion-reduce:transition-none", active ? "opacity-100" : "opacity-50")} />
    </span>
  )
}
