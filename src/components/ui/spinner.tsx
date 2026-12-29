import { cn } from "@/lib/utils"
import { Loader2Icon } from "lucide-react"

/** When motion is reduced, every form fades in place instead of turning. */
const turning = "animate-spin motion-reduce:animate-pulse"

function Spinner({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"svg"> & {
  /** `ring` shows its track, `spokes` ticks like a system spinner, `dots` suits typing and thinking. */
  variant?: "default" | "ring" | "spokes" | "dots"
}) {
  if (variant === "default") {
    return (
      <Loader2Icon
        data-slot="spinner"
        role="status"
        aria-label="Loading"
        className={cn("size-4", turning, className)}
        {...props}
      />
    )
  }

  return (
    <svg
      data-slot="spinner"
      data-variant={variant}
      role="status"
      aria-label="Loading"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      className={cn(
        "size-4",
        variant !== "dots" && turning,
        variant === "spokes" &&
          "[animation-duration:800ms] [animation-timing-function:steps(8,end)] motion-reduce:[animation-duration:2s] motion-reduce:[animation-timing-function:ease-in-out]",
        className
      )}
      {...props}
    >
      {variant === "ring" && (
        <>
          <circle cx="12" cy="12" r="9.5" className="opacity-20" />
          <path d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5" />
        </>
      )}
      {variant === "spokes" &&
        [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path
            key={i}
            d="M12 2.5v4.25"
            transform={`rotate(${i * 45} 12 12)`}
            opacity={0.16 + i * 0.12}
          />
        ))}
      {variant === "dots" &&
        [4, 12, 20].map((cx, i) => {
          const wave = {
            animationDuration: "1.2s",
            animationDelay: `${(i - 3) * 160}ms`,
          }
          // Two pulses on top of each other: one alone only fades to half.
          return (
            <g key={cx} className="animate-pulse" style={wave}>
              <circle
                cx={cx}
                cy="12"
                r="2.75"
                fill="currentColor"
                stroke="none"
                className="animate-pulse"
                style={wave}
              />
            </g>
          )
        })}
    </svg>
  )
}

export { Spinner }
