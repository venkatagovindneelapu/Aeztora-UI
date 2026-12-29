/** The name as a drawing, so it is always exactly as wide as its box, in any font. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 262" aria-hidden className={className}>
      <text x="-6" y="256" textLength="1012" lengthAdjust="spacingAndGlyphs" className="fill-current font-heading text-[352px] font-semibold">
        Tallow
      </text>
    </svg>
  )
}
