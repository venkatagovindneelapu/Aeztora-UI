/** Two orbits and a planet: an orrery seen from above. */
export function Logo() {
  return (
    <span className="flex items-center gap-2 font-semibold tracking-tight">
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="size-6 fill-none stroke-current stroke-[1.5]"
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="5.25" />
        <circle cx="12" cy="12" r="1.75" className="fill-current stroke-none" />
        <circle
          cx="19.1"
          cy="4.9"
          r="2.5"
          className="fill-current stroke-background"
        />
      </svg>
      The Orrery
    </span>
  )
}
