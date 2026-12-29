"use client"

import * as React from "react"
import { ArrowUpIcon, CheckIcon, CopyIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const MINUTE = 60_000
const units: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 525_600],
  ["month", 43_800],
  ["week", 10_080],
  ["day", 1_440],
  ["hour", 60],
  ["minute", 1],
]

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, MINUTE)
  return () => window.clearInterval(timer)
}

/** The age in words. The server does not know the visitor's clock, so it answers nothing and the date is shown. */
function useAge(builtAt: string) {
  const minute = React.useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / MINUTE),
    () => null
  )
  if (minute === null) return null
  const passed = minute - Math.floor(Date.parse(builtAt) / MINUTE)
  const [unit, size] = units.find(([, size]) => passed >= size) ?? units[units.length - 1]
  return new Intl.RelativeTimeFormat("en-US", { numeric: "auto" }).format(-Math.max(0, Math.floor(passed / size)), unit)
}

/** Version, commit and age in one stamp. A press copies a full line for a support message. */
function BuildStamp({
  product,
  version,
  commit,
  builtAt,
  newer,
  onUpdate,
  onCopied,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** Name used in the copied line. */
  product?: string
  version: string
  /** Short commit code. */
  commit?: string
  /** When it was built, as an ISO date. */
  builtAt: string
  /** A newer version that is ready. Shows a button that calls `onUpdate`. */
  newer?: string
  /** What the update button does. Without it the page reloads. */
  onUpdate?: () => void
  onCopied?: (text: string) => void
}) {
  const age = useAge(builtAt)
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const date = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(builtAt))
  const line = [product, version, commit ? `(${commit})` : null, `built ${builtAt}`].filter(Boolean).join(" ")

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(line)
    } catch {
      return
    }
    setCopied(true)
    onCopied?.(line)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div data-slot="build-stamp" className={cn("inline-flex max-w-full flex-wrap items-center gap-2 font-mono text-xs", className)} {...props}>
      <button
        type="button"
        onClick={copy}
        aria-label={`Version ${version}${commit ? `, commit ${commit}` : ""}. Copy for support`}
        className="group/stamp relative inline-flex h-8 items-stretch overflow-hidden rounded-md border bg-card text-muted-foreground shadow-control outline-none transition-colors hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span
          data-copied={copied ? "" : undefined}
          className="flex items-stretch divide-x transition-transform duration-250 ease-out data-copied:-translate-y-full motion-reduce:transition-none"
        >
          <span className="flex items-center bg-muted px-2.5 font-medium text-foreground">{version}</span>
          {commit ? <span className="flex items-center px-2.5">{commit}</span> : null}
          <span className="flex items-center px-2.5">{age ?? date}</span>
          <span className="flex items-center px-2">
            <CopyIcon aria-hidden className="size-3.5" />
          </span>
        </span>
        <span
          aria-hidden
          data-copied={copied ? "" : undefined}
          className="absolute inset-0 flex translate-y-full items-center justify-center gap-1.5 bg-primary font-medium text-primary-foreground transition-transform duration-250 ease-out data-copied:translate-y-0 motion-reduce:transition-none"
        >
          <CheckIcon className="size-3.5" />
          Copied for support
        </span>
      </button>
      {newer ? (
        <button
          type="button"
          onClick={() => (onUpdate ? onUpdate() : window.location.reload())}
          className="group/newer inline-flex h-8 items-center gap-1.5 rounded-md px-2 font-medium text-brand outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-left-2"
        >
          <ArrowUpIcon aria-hidden className="size-3.5 transition-transform duration-200 group-hover/newer:-translate-y-0.5 motion-reduce:transition-none" />
          Load {newer}
        </button>
      ) : null}
      <span role="status" className="sr-only">
        {copied ? "Copied for support" : ""}
      </span>
    </div>
  )
}

export { BuildStamp }
