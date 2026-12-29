import { cn } from "@/lib/utils"

import type { RepairId } from "./schedule"

/** A boot from the side. The parts on the job sheet are filled in. */
export function Boot({
  picked,
  className,
}: {
  picked: RepairId[]
  className?: string
}) {
  const part = (id: RepairId) =>
    cn(
      "transition-colors duration-200 motion-reduce:transition-none",
      picked.includes(id) ? "fill-foreground" : "fill-card"
    )

  return (
    <svg
      viewBox="0 0 250 160"
      role="img"
      aria-label="A lace-up boot from the side, with the parts we work on filled in"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("stroke-foreground", className)}
    >
      {/* Tongue, behind the upper */}
      <path d="M124 13L139 8C141 30 146 54 162 80" className="fill-card" />
      <path
        d="M46 12C48 34 47 52 41 74C36 92 34 106 36 124H232C234 108 222 98 200 93C174 87 152 78 140 60C132 47 128 30 127 12C100 8 72 8 46 12Z"
        className={cn(
          "transition-colors duration-200 motion-reduce:transition-none",
          picked.includes("clean") ? "fill-foreground/15" : "fill-card"
        )}
      />
      {/* Heel counter and toe cap */}
      <path d="M40 80C58 84 70 98 72 124" fill="none" />
      <path d="M194 92C186 102 183 112 184 124" fill="none" />
      {/* Laces */}
      <path
        d="M115 28L139 24M117 40L141 36M122 52L145 47M129 64L150 57M139 75L156 68"
        fill="none"
      />
      {/* The side seam */}
      <path
        d="M138 84C129 95 123 109 122 124"
        fill="none"
        strokeWidth={picked.includes("seam") ? 3.5 : 1.5}
        strokeDasharray={picked.includes("seam") ? "5 6" : "2 4"}
      />
      <path
        d="M32 124H236C239 124 240 127 239 130C238 133 235 135 231 135H104L96 138H34C31 134 30 128 32 124Z"
        className={part("sole")}
      />
      <path d="M34 141H95L91 156H37Z" className={part("heel")} />
    </svg>
  )
}
