"use client"

import * as React from "react"
import { ArrowUpRightIcon } from "lucide-react"
import { NumberTicker } from "@/components/ui/number-ticker"
import { cn } from "@/lib/utils"

type SocialLink = {
  /** Name of the place, such as `Photos`. */
  name: string
  /** Your name there. */
  handle: string
  href: string
  icon: React.ReactNode
  followers: number
}

/** Social links that share one counter. The counter belongs to the link that was pointed at last. */
function SocialRow({
  links,
  value,
  defaultValue = 0,
  onValueChange,
  unit = "followers",
  layout = "stack",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  links: SocialLink[]
  /** Position of the link the counter belongs to. Use with `onValueChange`. */
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  /** The word after the number. */
  unit?: string
  /** `stack` has a large counter above the links, `inline` fits on one line. */
  layout?: "stack" | "inline"
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const at = Math.min(value ?? inner, links.length - 1)
  const active = links[at]
  const choose = (next: number) => {
    setInner(next)
    onValueChange?.(next)
  }
  const stack = layout === "stack"

  return (
    <div
      data-slot="social-row"
      data-layout={layout}
      className={cn("min-w-0 text-sm", stack ? "flex w-full max-w-sm flex-col gap-4" : "flex flex-wrap items-center gap-x-4 gap-y-2", className)}
      {...props}
    >
      <div aria-hidden className={cn("min-w-0", stack ? "flex flex-col" : "order-last flex items-baseline gap-1.5")}>
        <span className={cn("flex items-baseline gap-2", !stack && "contents")}>
          <NumberTicker
            value={active.followers}
            className={stack ? "font-heading text-4xl font-semibold tracking-tight" : "font-medium"}
          />
          <span className="text-muted-foreground">{unit}</span>
        </span>
        <span className={cn("truncate text-muted-foreground", !stack && "hidden sm:inline")}>
          {stack ? `${active.name}, ` : "as "}
          <span className="font-medium text-foreground">{active.handle}</span>
        </span>
      </div>
      <ul
        className={cn("relative isolate flex rounded-lg border bg-card shadow-control", stack ? "w-full" : "w-fit")}
        style={{ "--at": at, "--count": links.length } as React.CSSProperties}
      >
        <li
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 -z-1 w-[calc(100%/var(--count))] translate-x-[calc(var(--at)*100%)] border-b-2 border-foreground bg-muted transition-transform duration-250 ease-out motion-reduce:transition-none"
        />
        {links.map((link, index) => (
          <li key={link.name} className={cn("flex-1", index > 0 && "border-l")}>
            <a
              href={link.href}
              aria-label={`${link.name}, ${link.handle}, ${link.followers.toLocaleString("en-US")} ${unit}`}
              data-active={index === at ? "" : undefined}
              onPointerEnter={() => choose(index)}
              onFocus={() => choose(index)}
              className={cn(
                "group/social relative flex items-center justify-center overflow-hidden text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset data-active:text-foreground [&_svg]:size-4.5",
                stack ? "h-12" : "h-9 w-11"
              )}
            >
              <span className="transition-[translate,opacity] duration-200 group-active/social:-translate-y-1 motion-reduce:transition-none">{link.icon}</span>
              {stack ? (
                <ArrowUpRightIcon
                  aria-hidden
                  className="absolute top-1 right-1 size-3! translate-y-1 -translate-x-1 opacity-0 transition-[translate,opacity] duration-200 group-hover/social:translate-0 group-hover/social:opacity-100 group-focus-visible/social:translate-0 group-focus-visible/social:opacity-100 motion-reduce:transition-none"
                />
              ) : null}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { SocialRow, type SocialLink }
