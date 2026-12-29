"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

type AnswerBranch = {
  id: string
  /** Why this version exists: "First answer", "Shorter". */
  label: string
  /** When it was made, ready to read. */
  time?: string
  content: React.ReactNode
}

/** Shows one version of an answer at a time. The edges of the others look out from under it. */
function AnswerBranches({
  branches,
  value,
  defaultValue,
  onValueChange,
  actions,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  /** All versions, oldest first. */
  branches: AnswerBranch[]
  /** Id of the version on show. Use with `onValueChange`. */
  value?: string
  /** Id of the version to start with. The newest one when left out. */
  defaultValue?: string
  onValueChange?: (id: string) => void
  /** Other buttons for the row, such as copy or retry. */
  actions?: React.ReactNode
}) {
  const calm = useReducedMotion()
  const [own, setOwn] = React.useState(defaultValue)
  const [listOpen, setListOpen] = React.useState(false)
  const found = branches.findIndex((branch) => branch.id === (value ?? own))
  const index = found < 0 ? branches.length - 1 : found
  const branch = branches[index]
  const [seen, setSeen] = React.useState({ index, way: 1 })

  if (seen.index !== index) setSeen({ index, way: index > seen.index ? 1 : -1 })

  function go(next: number) {
    const target = branches[next]
    if (!target) return
    setOwn(target.id)
    onValueChange?.(target.id)
  }

  if (!branch) return null
  const shift = calm ? 0 : seen.way * 28

  return (
    <div
      data-slot="answer-branches"
      onKeyDown={(event) => {
        if (listOpen || (event.target as HTMLElement).closest("input, textarea, [contenteditable]")) return
        if (event.key === "ArrowLeft") go(index - 1)
        if (event.key === "ArrowRight") go(index + 1)
      }}
      className={cn("w-full min-w-0 text-sm", className)}
      {...props}
    >
      <div className="relative isolate">
        {/* One edge on the left for every older version, one on the right for every newer one. Three at most. */}
        {([-1, 1] as const).map((side) =>
          [1, 2, 3].map((depth) => {
            const there = side < 0 ? index >= depth : branches.length - 1 - index >= depth
            return (
              <span
                key={side * depth}
                aria-hidden
                style={{
                  [side < 0 ? "left" : "right"]: -depth * 6,
                  top: depth * 8,
                  bottom: depth * 8,
                  zIndex: -depth,
                  translate: there || calm ? "0" : `${-side * 6}px`,
                }}
                className={cn(
                  "absolute w-8 rounded-lg border bg-card transition-[opacity,translate] duration-250 ease-out motion-reduce:transition-none",
                  there ? "opacity-100" : "opacity-0"
                )}
              />
            )
          })
        )}
        <div className="relative overflow-hidden rounded-lg border bg-card shadow-raised">
          <AnimatePresence initial={false} mode="popLayout" custom={shift}>
            <motion.div
              key={branch.id}
              custom={shift}
              variants={{
                from: (x: number) => ({ x, opacity: 0 }),
                here: { x: 0, opacity: 1 },
                gone: (x: number) => ({ x: -x, opacity: 0 }),
              }}
              initial="from"
              animate="here"
              exit="gone"
              transition={{ type: "spring", duration: 0.35, bounce: 0 }}
              className="p-4 leading-relaxed"
            >
              {branch.content}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-1 text-muted-foreground">
        <Button variant="ghost" size="icon" aria-label="Older version" disabled={index === 0} onClick={() => go(index - 1)}>
          <ChevronLeftIcon />
        </Button>
        <Popover open={listOpen} onOpenChange={setListOpen}>
          <PopoverTrigger
            render={
              <Button
                variant="ghost"
                className="px-1.5 text-foreground tabular-nums"
                aria-label={`Version ${index + 1} of ${branches.length}: ${branch.label}. Show all`}
              />
            }
          >
            {index + 1} / {branches.length}
          </PopoverTrigger>
          <PopoverContent align="start" className="w-64 gap-0 p-1">
            <ul>
              {branches.map((item, at) => (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={at === index}
                    onClick={() => {
                      go(at)
                      setListOpen(false)
                    }}
                    className="flex h-9 w-full items-center gap-2.5 rounded-md px-2 text-left outline-none hover:bg-muted focus-visible:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                  >
                    <span className="w-4 text-right text-xs text-muted-foreground tabular-nums">{at + 1}</span>
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    {item.time ? <span className="text-xs text-muted-foreground tabular-nums">{item.time}</span> : null}
                    <CheckIcon aria-hidden className={cn("size-4 shrink-0", at !== index && "invisible")} />
                  </button>
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>
        <Button variant="ghost" size="icon" aria-label="Newer version" disabled={index === branches.length - 1} onClick={() => go(index + 1)}>
          <ChevronRightIcon />
        </Button>
        <span aria-live="polite" className="min-w-0 truncate pl-1 text-xs">
          {branch.label}
        </span>
        {actions ? <span className="ml-auto flex shrink-0 items-center gap-0.5">{actions}</span> : null}
      </div>
    </div>
  )
}

export { AnswerBranches, type AnswerBranch }
