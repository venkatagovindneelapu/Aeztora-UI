import { cn } from "@/lib/utils"

/** A price the way a shelf label writes it: big pounds, small pence. Its size follows the font size. */
export function Price({ value, className }: { value: number; className?: string }) {
  const [pounds, pence] = value.toFixed(2).split(".")
  return (
    <span className={cn("relative inline-flex font-heading leading-none font-semibold tracking-tight tabular-nums", className)}>
      <span className="sr-only">£{value.toFixed(2)}</span>
      <span aria-hidden className="mt-[0.12em] mr-[0.05em] text-[0.55em] leading-none">
        £
      </span>
      <span aria-hidden className="self-baseline">{pounds}</span>
      <span aria-hidden className="mt-[0.12em] ml-[0.08em] text-[0.5em] leading-none">
        {pence}
      </span>
    </span>
  )
}
