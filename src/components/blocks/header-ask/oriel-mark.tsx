/** Oriel's mark: a window that stands out from the wall. Put your own logo in its place. */
export function OrielMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path d="M4 21V11a8 8 0 0 1 5.5-7.6V21Z" fill="currentColor" opacity=".45" />
      <path d="M11 21V3.05a8 8 0 0 1 9 7.95v10Z" fill="currentColor" />
    </svg>
  )
}
