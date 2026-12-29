"use client"

import * as React from "react"
import { ChevronRightIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Checkbox } from "@/components/ui/checkbox"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

type ChecklistNode = {
  id: string
  label: string
  /** A quiet word at the right end, such as a day or a price. */
  note?: React.ReactNode
  children?: ChecklistNode[]
}

const leavesOf = (node: ChecklistNode): string[] => (node.children?.length ? node.children.flatMap(leavesOf) : [node.id])

type Shared = {
  ticked: string[]
  strike: boolean
  closed: string[]
  toggle: (node: ChecklistNode, on: boolean) => void
  fold: (id: string) => void
}

function Node({ node, order, shared }: { node: ChecklistNode; order: number; shared: Shared }) {
  const calm = useReducedMotion()
  const id = React.useId()
  const branch = !!node.children?.length
  const leaves = leavesOf(node)
  const done = leaves.filter((leaf) => shared.ticked.includes(leaf)).length
  const all = done === leaves.length
  const open = !shared.closed.includes(node.id)

  return (
    <li data-slot="nested-checklist-item" data-done={all || undefined} className="relative">
      <div className={cn("flex min-h-9 items-center gap-2.5 rounded-md pr-2 pl-2 transition-colors hover:bg-muted/60", branch && "font-medium")}>
        <Checkbox id={id} checked={all} indeterminate={done > 0 && !all} onCheckedChange={(on) => shared.toggle(node, on)} />
        <label htmlFor={id} className={cn("relative min-w-0 cursor-default truncate py-1.5 leading-5 transition-colors duration-200", shared.strike && all && "text-muted-foreground")}>
          {node.label}
          {shared.strike && (
            <span
              aria-hidden
              // Ticking a parent crosses its children out one after another.
              style={{ transitionDelay: calm ? undefined : `${Math.min(order, 8) * 40}ms` }}
              className={cn("absolute top-1/2 left-0 h-px w-full origin-left bg-muted-foreground transition-transform duration-300 ease-out motion-reduce:transition-none", all ? "scale-x-100" : "scale-x-0")}
            />
          )}
        </label>
        {node.note && <span className="ml-auto shrink-0 text-xs font-normal text-muted-foreground tabular-nums">{node.note}</span>}
        {branch && (
          <button
            type="button"
            aria-expanded={open}
            aria-label={`${open ? "Close" : "Open"} ${node.label}`}
            onClick={() => shared.fold(node.id)}
            className={cn("flex h-8 shrink-0 items-center gap-2 rounded-md pr-1 pl-2 text-xs font-normal text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50", !node.note && "ml-auto")}
          >
            <span aria-hidden className="flex w-12 gap-px">
              {leaves.length <= 12 ? (
                leaves.map((leaf, index) => (
                  <span key={leaf} style={{ transitionDelay: `${index * 25}ms` }} className={cn("h-1.5 flex-1 transition-colors duration-200", index < done ? (all ? "bg-success" : "bg-brand") : "bg-foreground/15")} />
                ))
              ) : (
                <span className="h-1.5 flex-1 bg-foreground/15">
                  <span className={cn("block h-full origin-left transition-transform duration-300", all ? "bg-success" : "bg-brand")} style={{ transform: `scaleX(${done / leaves.length})` }} />
                </span>
              )}
            </span>
            <span className="min-w-8 text-right tabular-nums">{`${done}/${leaves.length}`}</span>
            <ChevronRightIcon className={cn("size-3.5 transition-transform duration-200 motion-reduce:transition-none", open && "rotate-90")} />
          </button>
        )}
      </div>
      <AnimatePresence initial={false}>
        {branch && open && (
          <motion.ul
            key="children"
            initial={calm ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: calm ? 0 : 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative ml-4 overflow-clip border-l pl-2.5 [overflow-clip-margin:6px]"
          >
            {node.children!.map((child, index) => (
              <Node key={child.id} node={child} order={index} shared={shared} />
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  )
}

/** Tasks inside tasks. The state of a parent comes from what is under it, so there is only one truth to keep. */
function NestedChecklist({
  label,
  items,
  value,
  defaultValue = [],
  onValueChange,
  strike = true,
  defaultClosed = [],
  className,
  ...props
}: Omit<React.ComponentProps<"ul">, "children" | "defaultValue"> & {
  /** What the list is for, for screen readers. */
  label: string
  items: ChecklistNode[]
  /** Ids of the ticked entries without children. Parents follow by themselves. */
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** Crosses out what is done. Turn it off when people pick options. */
  strike?: boolean
  /** Branches that start closed. */
  defaultClosed?: string[]
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [closed, setClosed] = React.useState(defaultClosed)
  const ticked = value ?? inner

  const shared: Shared = {
    ticked,
    strike,
    closed,
    toggle: (node, on) => {
      const leaves = leavesOf(node)
      const rest = ticked.filter((id) => !leaves.includes(id))
      const next = on ? [...rest, ...leaves] : rest
      setInner(next)
      onValueChange?.(next)
    },
    fold: (id) => setClosed((now) => (now.includes(id) ? now.filter((other) => other !== id) : [...now, id])),
  }

  return (
    <ul data-slot="nested-checklist" aria-label={label} className={cn("w-full min-w-0 text-sm", className)} {...props}>
      {items.map((node, index) => (
        <Node key={node.id} node={node} order={index} shared={shared} />
      ))}
    </ul>
  )
}

export { NestedChecklist, leavesOf, type ChecklistNode }
