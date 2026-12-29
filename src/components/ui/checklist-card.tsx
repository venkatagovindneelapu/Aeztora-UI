"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"
import { AnimatePresence, MotionConfig, motion } from "motion/react"
import { cn } from "@/lib/utils"

import { Checkbox } from "@/components/ui/checkbox"

type ChecklistItem = {
  /** Unique name of the task. */
  id: string
  label: string
  /** A line of help under the task. It folds away once the task is done. */
  help?: React.ReactNode
  /** A link or button at the right end, while the task is open. */
  action?: React.ReactNode
}

/** A short list of tasks. Finished ones sink to the bottom and the ring fills. */
function ChecklistCard({
  title,
  items,
  value: valueProp,
  defaultValue = [],
  onValueChange,
  sink = true,
  doneText = "All done",
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title" | "defaultValue"> & {
  title: string
  items: ChecklistItem[]
  /** Ids of the finished tasks. Use with `onValueChange`. */
  value?: string[]
  /** Finished at the start. */
  defaultValue?: string[]
  /** Called when a task is ticked or opened again. */
  onValueChange?: (value: string[]) => void
  /** Move finished tasks to the bottom. */
  sink?: boolean
  /** Shown next to the title when nothing is left. */
  doneText?: string
}) {
  const id = React.useId()
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp ?? inner
  const done = items.filter((item) => value.includes(item.id))
  const open = items.filter((item) => !value.includes(item.id))
  const list = sink ? [...open, ...done] : items
  const complete = items.length > 0 && open.length === 0

  const toggle = (item: string, ticked: boolean) => {
    const next = ticked ? [...value, item] : value.filter((other) => other !== item)
    setInner(next)
    onValueChange?.(next)
  }

  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", duration: 0.45, bounce: 0.12 }}>
      <section
        data-slot="checklist-card"
        data-complete={complete ? "" : undefined}
        aria-labelledby={`${id}-title`}
        className={cn("w-full max-w-sm rounded-xl bg-card text-sm text-card-foreground shadow-raised ring-1 ring-foreground/10", className)}
        {...props}
      >
        <header className="flex items-center gap-3 border-b p-4">
          <Ring share={items.length ? done.length / items.length : 0} />
          <div className="min-w-0">
            <h3 id={`${id}-title`} className="truncate font-heading font-semibold">{title}</h3>
            <p aria-live="polite" className={cn("tabular-nums transition-colors", complete ? "font-medium text-success" : "text-muted-foreground")}>
              {complete ? doneText : `${done.length} of ${items.length} done`}
            </p>
          </div>
        </header>
        <ul className="relative p-2">
          {list.map((item) => {
            const ticked = value.includes(item.id)
            return (
              <motion.li key={item.id} layout="position" className="relative flex items-start gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted/60">
                <Checkbox id={`${id}-${item.id}`} checked={ticked} onCheckedChange={(next) => toggle(item.id, next === true)} className="mt-0.5" />
                <div className="min-w-0 flex-1">
                  <label htmlFor={`${id}-${item.id}`} className={cn("relative inline cursor-pointer transition-colors", ticked && "text-muted-foreground")}>
                    
                    <span
                      className={cn(
                        "line-through decoration-transparent transition-[text-decoration-color] duration-300",
                        ticked && "decoration-current"
                      )}
                    >
                      {item.label}
                    </span>
                    <span className="absolute -inset-x-9 -inset-y-2" />
                  </label>
                  {item.help && !ticked ? <p className="mt-0.5 text-pretty text-muted-foreground">{item.help}</p> : null}
                </div>
                {item.action && !ticked ? <div className="relative shrink-0">{item.action}</div> : null}
              </motion.li>
            )
          })}
        </ul>
      </section>
    </MotionConfig>
  )
}

/** The ring that fills. It turns into a check when it is full. */
function Ring({ share }: { share: number }) {
  const full = share >= 1
  return (
    <span aria-hidden className="relative flex size-10 shrink-0 items-center justify-center">
      <svg viewBox="0 0 40 40" fill="none" className="absolute inset-0 size-full -rotate-90">
        <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="4" className="text-foreground/12" />
        <motion.circle
          cx="20"
          cy="20"
          r="17"
          stroke="currentColor"
          strokeWidth="4"
          className={cn("transition-colors duration-300", full ? "text-success" : "text-foreground")}
          initial={false}
          animate={{ pathLength: share, opacity: share ? 1 : 0 }}
        />
      </svg>
      <AnimatePresence initial={false}>
        {full ? (
          <motion.span key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", duration: 0.5, bounce: 0.5 }} className="text-success">
            <CheckIcon className="size-4.5" strokeWidth={3} />
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  )
}

export { ChecklistCard, type ChecklistItem }
