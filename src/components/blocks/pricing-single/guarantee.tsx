const ticks = Array.from({ length: 24 }, (_, index) => index * 15)

/** A drawn stamp: a ring of ticks around the number of days. */
function Seal() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 80 80"
      fill="none"
      stroke="currentColor"
      className="size-20 shrink-0 text-foreground"
    >
      <circle cx="40" cy="40" r="39.5" opacity="0.25" />
      {ticks.map((angle) => (
        <path
          key={angle}
          d={angle % 90 === 0 ? "M40 5v8" : "M40 5v4"}
          transform={`rotate(${angle} 40 40)`}
          opacity="0.6"
        />
      ))}
      <circle cx="40" cy="40" r="23.5" opacity="0.25" />
      <text
        x="40"
        y="44"
        textAnchor="middle"
        stroke="none"
        fill="currentColor"
        fontSize="20"
        fontWeight="600"
        letterSpacing="-0.5"
      >
        30
      </text>
      <text
        x="40.6"
        y="53"
        textAnchor="middle"
        stroke="none"
        fill="currentColor"
        opacity="0.65"
        fontSize="5.5"
        letterSpacing="1.2"
        className="font-mono"
      >
        DAYS
      </text>
    </svg>
  )
}

export function Guarantee() {
  return (
    <div className="flex items-start gap-5">
      <Seal />
      <div className="min-w-0 text-sm">
        <h3 className="text-base font-semibold">Money back, no forms</h3>
        <p className="mt-1.5 text-pretty text-muted-foreground">
          Write to us inside 30 days and the whole payment goes back the same
          day. Last year 212 people asked. All 212 were paid.
        </p>
      </div>
    </div>
  )
}
