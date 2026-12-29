"use client"

import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

import { count, fits, limits, place, plans, yours, type PlanId } from "./data"

/** What stands between you and the chosen plan, or what you gain by it. */
export function NextStep({
  plan,
  used,
  done,
  onDone,
  moving,
  onMove,
}: {
  plan: PlanId
  used: Record<string, number>
  done: string[]
  onDone: (id: string, checked: boolean) => void
  moving: PlanId | null
  onMove: (plan: PlanId | null) => void
}) {
  const target = plans[place(plan)]
  const now = plans[place(yours)]
  const down = place(plan) < place(yours)
  const same = plan === yours
  const cuts = down ? limits.filter((limit) => limit.cut && !fits(limit.used, limit, plan)) : []
  const open = limits.filter((limit) => !fits(used[limit.id], limit, plan)).length
  const gap = Math.abs(target.price - now.price)

  return (
    <section aria-labelledby="settings-limits-next" className="grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
      <div>
        <h2 id="settings-limits-next" className="font-heading text-2xl font-semibold tracking-tight text-balance">
          {same ? "Your plan fits" : down ? `Make it fit ${target.name}` : `What ${target.name} adds`}
        </h2>
        <p aria-live="polite" className="mt-2 text-sm text-pretty text-muted-foreground">
          {same
            ? "Nothing is close to its ceiling. Pick another plan to see where you would stand."
            : down
              ? open
                ? `${open} of ${limits.length} limits are too tight. Tick what you want us to do.`
                : "Everything fits. We do the ticked work on the day you move."
              : "Room for more, from the moment you move. You pay for the days that are left."}
        </p>
        {!same && (
          <div className="mt-6">
            {moving === plan ? (
              <p className="flex flex-wrap items-center gap-x-3 text-sm" role="status">
                <CheckIcon aria-hidden className="size-4 text-success" />
                {down ? `You move to ${target.name} on 1 January.` : `You are on ${target.name} now.`}
                <Button variant="link" className="px-0" onClick={() => onMove(null)}>
                  Undo
                </Button>
              </p>
            ) : (
              <Button size="lg" disabled={open > 0} onClick={() => onMove(plan)}>
                {down ? `Move to ${target.name}, save $${gap} a month` : `Move to ${target.name}, $${gap} a month more`}
              </Button>
            )}
          </div>
        )}
      </div>

      <ul className="border-t text-sm">
        {down
          ? cuts.map((limit) => (
              <li key={limit.id} className="border-b">
                <label className="flex cursor-pointer items-start gap-3 py-3.5">
                  <Checkbox
                    className="mt-0.5"
                    checked={done.includes(limit.id)}
                    onCheckedChange={(checked) => onDone(limit.id, checked)}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{limit.cut?.label}</span>
                    <span className="text-muted-foreground">{limit.cut?.note}</span>
                  </span>
                  <span className="text-right text-muted-foreground tabular-nums">
                    {count(limit.used, limit.unit)} to{" "}
                    <span className="text-foreground">{count(limit.used - (limit.cut?.by ?? 0), limit.unit)}</span>
                  </span>
                </label>
              </li>
            ))
          : limits.map((limit) => {
              const ceiling = limit.ceilings[place(plan)]
              const before = limit.ceilings[place(yours)]
              return (
                <li key={limit.id} className="flex justify-between gap-4 border-b py-3">
                  <span className="font-medium">{limit.name}</span>
                  <span className="text-muted-foreground tabular-nums">
                    {same
                      ? ceiling === null
                        ? "No limit"
                        : `${count(ceiling - used[limit.id], limit.unit)} left`
                      : `${count(before, limit.unit)} to ${count(ceiling, limit.unit).toLowerCase().replace("gb", "GB")}`}
                  </span>
                </li>
              )
            })}
      </ul>
    </section>
  )
}
