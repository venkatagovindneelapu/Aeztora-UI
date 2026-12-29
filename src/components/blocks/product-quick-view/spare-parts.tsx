const parts = [
  { number: "04", name: "Seat cover, wool", price: "$84" },
  { number: "07", name: "Stool leg, painted", price: "$19" },
  { number: "11", name: "Felt feet, set of four", price: "$6" },
  { number: "12", name: "The key", price: "$3" },
]

/** Closes the grid with the promise behind it: every part can be bought again. */
export function SpareParts() {
  return (
    <li className="grid gap-x-6 gap-y-5 rounded-xl bg-muted p-1 text-sm ring-1 ring-foreground/5 col-span-2 sm:grid-cols-[1fr_1.2fr]">
      <div className="flex flex-col p-3">
        <svg viewBox="0 0 120 56" aria-hidden className="h-14 w-auto self-start">
          <path d="M8 42H92q12 0 12-12V8" className="fill-none stroke-foreground stroke-[9]" strokeLinejoin="round" />
          <path d="M8 39.5H92q9.5 0 9.5-9.5V8" className="fill-none stroke-background/40 stroke-[1.5]" />
        </svg>
        <h3 className="mt-6 text-xl font-semibold tracking-tight text-balance">One key opens all of it</h3>
        <p className="mt-1.5 text-pretty text-muted-foreground">
          Every part has a number on it. Order the one that broke and keep the rest.
        </p>
      </div>
      <dl className="flex flex-col divide-y rounded-lg bg-card px-4 shadow-raised ring-1 ring-foreground/10">
        {parts.map((part) => (
          <div key={part.number} className="flex flex-1 items-center gap-3 py-3">
            <dt className="flex min-w-0 flex-1 items-center gap-3">
              <span className="font-mono text-xs text-muted-foreground">{part.number}</span>
              <span className="truncate font-medium">{part.name}</span>
            </dt>
            <dd className="tabular-nums">{part.price}</dd>
          </div>
        ))}
      </dl>
    </li>
  )
}
