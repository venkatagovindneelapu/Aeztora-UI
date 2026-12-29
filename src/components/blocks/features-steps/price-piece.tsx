"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

import { repairs, type RepairId } from "./schedule"

export function PricePiece({
  picked,
  onPickedChange,
}: {
  picked: RepairId[]
  onPickedChange: (picked: RepairId[]) => void
}) {
  const total = repairs
    .filter((repair) => picked.includes(repair.id))
    .reduce((sum, repair) => sum + repair.price, 0)

  return (
    <>
      <ul className="divide-y">
        {repairs.map((repair) => {
          const on = picked.includes(repair.id)
          return (
            <li key={repair.id}>
              <label className="flex cursor-pointer items-center gap-3 px-4 py-2.5 transition-colors hover:bg-muted/50">
                <Checkbox
                  checked={on}
                  onCheckedChange={(next) =>
                    onPickedChange(
                      next
                        ? [...picked, repair.id]
                        : picked.filter((id) => id !== repair.id)
                    )
                  }
                />
                <span className={cn(!on && "text-muted-foreground")}>
                  {repair.name}
                </span>
                <span
                  className={cn(
                    "ml-auto tabular-nums",
                    !on && "text-muted-foreground"
                  )}
                >
                  £{repair.price}
                </span>
              </label>
            </li>
          )
        })}
      </ul>
      <p className="flex justify-between border-t bg-muted/60 px-4 py-2.5 font-medium">
        <span>With postage both ways</span>
        <span role="status" className="tabular-nums">
          £{total}
        </span>
      </p>
    </>
  )
}
