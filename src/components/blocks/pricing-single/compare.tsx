/** What the same four tools cost when you rent them one by one. */
const apart = [
  { name: "Portfolio site", price: 18 },
  { name: "Proofing room", price: 15 },
  { name: "Print store", price: 12 },
  { name: "File backup", price: 9 },
]

const sum = apart.reduce((total, tool) => total + tool.price, 0)
const label =
  "font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase"

export function Compare({ price }: { price: number }) {
  return (
    <div className="border-t px-5 py-5 text-sm sm:px-6">
      <div className="flex items-baseline justify-between gap-4">
        <h4 className={label}>Rented one by one</h4>
        <p className="font-medium tabular-nums">${sum} a month</p>
      </div>
      <div
        role="img"
        aria-label={`Four separate tools come to $${sum} a month. Contact Sheet is $${price}.`}
        className="mt-2.5"
      >
        <div className="flex h-2.5 gap-px">
          {apart.map((tool) => (
            <span
              key={tool.name}
              style={{ flexGrow: tool.price }}
              className="basis-0 bg-foreground/15 first:rounded-l-sm last:rounded-r-sm"
            />
          ))}
        </div>
      </div>
      {/* Each name stands under its own piece of the bar. */}
      <dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-muted-foreground sm:flex sm:gap-px">
        {apart.map((tool) => (
          <div
            key={tool.name}
            style={{ flexGrow: tool.price }}
            className="flex min-w-0 basis-0 gap-2 tabular-nums max-sm:justify-between"
          >
            <dt className="truncate">{tool.name}</dt>
            <dd className="text-foreground">${tool.price}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <p className={label}>All four, here</p>
        <p className="font-medium tabular-nums">${price} a month</p>
      </div>
      <div className="mt-2.5 h-2.5">
        <div
          style={{ width: `${(price / sum) * 100}%` }}
          className="h-full rounded-sm bg-primary transition-[width] duration-300 ease-out motion-reduce:transition-none"
        />
      </div>
    </div>
  )
}
