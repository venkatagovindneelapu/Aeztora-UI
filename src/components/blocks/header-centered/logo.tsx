/** A sounding weight on its line. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="flex items-center gap-2.5 text-lg font-semibold tracking-[0.32em] uppercase">
        <svg viewBox="0 0 20 24" aria-hidden className="h-6 w-5 shrink-0">
          <path d="M10 0v9" className="fill-none stroke-current stroke-[1.5]" />
          <path d="M6 9h8l2 12a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" className="fill-current" />
        </svg>
        {/* The last letter carries tracking too. This takes it back, so the word sits in the middle. */}
        <span className="-mr-[0.32em]">Fathom</span>
      </span>
    </span>
  )
}
