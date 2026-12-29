import { cn } from "@/lib/utils"

/** A full-width row with a hairline under it. The content keeps to one ruled column. */
export function Row({
  className,
  children,
  grow = false,
}: {
  className?: string
  children: React.ReactNode
  grow?: boolean
}) {
  return (
    <div className={cn("flex border-b last:border-b-0", grow && "flex-1")}>
      <div
        className={cn(
          "mx-auto w-full max-w-xl border-x border-transparent px-5 sm:border-border sm:px-10",
          className
        )}
      >
        {children}
      </div>
    </div>
  )
}

/** The product's own mark: a handwritten letter l. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground",
        className
      )}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className="size-4"
        aria-hidden
      >
        <path d="M3.5 10.5c3.4-.6 6.3-4 6.2-6.7C9.6 1.7 7 2.5 6.6 6c-.4 3.9.7 7.4 3.1 7.4 1.2 0 2.1-.7 2.8-1.7" />
      </svg>
    </span>
  )
}
