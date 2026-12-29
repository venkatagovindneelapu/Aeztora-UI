import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-pulse rounded-md bg-foreground/8 motion-reduce:animate-none dark:bg-foreground/10",
        className
      )}
      {...props}
    />
  )
}

/**
 * Bars that take exactly the space of real text. It follows the text size around it,
 * so nothing moves when the words arrive.
 */
function SkeletonText({
  lines = 1,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** How many lines of text to stand in for. The last of several lines is shorter. */
  lines?: number
}) {
  return (
    <div
      data-slot="skeleton-text"
      aria-hidden
      className={cn("w-full", className)}
      {...props}
    >
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} className="flex h-lh items-center">
          <Skeleton
            className={cn(
              "h-[0.7em] w-full rounded-sm",
              lines > 1 && i === lines - 1 && "w-2/3"
            )}
          />
        </div>
      ))}
    </div>
  )
}

export { Skeleton, SkeletonText }
