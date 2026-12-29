import { Badge } from "@/components/ui/badge"

const lines = [
  { name: "Shop sign, painted by hand", detail: "1 sign", amount: 640 },
  { name: "Gold leaf on two windows", detail: "2 at $145", amount: 290 },
  { name: "Fitting", detail: "3 hours at $60", amount: 180 },
]

const dollars = (amount: number) =>
  amount.toLocaleString("en-US", { style: "currency", currency: "USD" })

/** Two letters for the mark: the first of each of the first two words. */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((word) => /^[\p{L}\d]/u.test(word))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("")

/** A real invoice, drawn in the page. It takes the name as it is typed. */
export function Invoice({ name, ready }: { name: string; ready: boolean }) {
  const total = lines.reduce((sum, line) => sum + line.amount, 0)

  return (
    <div
      role="img"
      aria-label={`Invoice from ${name} for ${dollars(total)}`}
      className="flex flex-col rounded-xl bg-card p-5 text-sm text-card-foreground shadow-floating ring-1 ring-foreground/10 sm:p-7 lg:rounded-b-none dark:bg-popover"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary font-medium text-primary-foreground">
            {initials(name) || "?"}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-base font-semibold">
              {name}
            </span>
            <span className="block text-muted-foreground">Invoice 0001</span>
          </span>
        </div>
        <Badge variant={ready ? "success" : "secondary"} dot>
          {ready ? "Saved" : "Draft"}
        </Badge>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 border-y py-4">
        <div>
          <p className="text-muted-foreground">To</p>
          <p className="mt-0.5 font-medium">Halden Bikes</p>
          <p className="text-muted-foreground">9 Weir Lane</p>
        </div>
        <div>
          <p className="text-muted-foreground">Due</p>
          <p className="mt-0.5 font-medium">In 14 days</p>
          <p className="text-muted-foreground">By card or transfer</p>
        </div>
      </div>

      <ul className="divide-y">
        {lines.map((line) => (
          <li
            key={line.name}
            className="flex items-baseline justify-between gap-4 py-3"
          >
            <span className="min-w-0">
              <span className="block truncate">{line.name}</span>
              <span className="block text-muted-foreground tabular-nums">
                {line.detail}
              </span>
            </span>
            <span className="tabular-nums">{dollars(line.amount)}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-baseline justify-between gap-4 border-t pt-4">
        <span className="font-medium">Total</span>
        <span className="text-xl font-semibold tracking-tight tabular-nums">
          {dollars(total)}
        </span>
      </div>
    </div>
  )
}
