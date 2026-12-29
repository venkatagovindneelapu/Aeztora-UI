"use client"

import * as React from "react"
import { ArrowLeftIcon, ArrowRightIcon, ChevronDownIcon, CopyIcon, PencilIcon, PlusIcon, Trash2Icon } from "lucide-react"
import { AnimatePresence, Reorder, motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

type SavedView = {
  id: string
  name: string
  icon?: React.ReactNode
  /** How many rows the view shows. */
  count?: number
  /** It stays where it is and cannot be renamed or deleted. */
  locked?: boolean
}

/** Tabs for saved views. Drag to move one, open its menu to rename, copy or delete it. */
function ViewTabs({
  views,
  onViewsChange,
  value,
  onValueChange,
  onAdd,
  onDuplicate,
  changed = false,
  onSave,
  onUndo,
  label = "Saved views",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  views: SavedView[]
  /** Called after a rename, a move or a delete. */
  onViewsChange: (views: SavedView[]) => void
  /** The id of the open view. */
  value: string
  onValueChange: (id: string) => void
  /** Makes a new view from what is on screen. Leave out to hide the button. */
  onAdd?: () => void
  /** Copies a view. Leave out to hide the choice. */
  onDuplicate?: (view: SavedView) => void
  /** The open view was changed and not saved yet. */
  changed?: boolean
  onSave?: () => void
  onUndo?: () => void
  /** Names the row for screen readers. */
  label?: string
}) {
  const [renaming, setRenaming] = React.useState<string | null>(null)
  const field = React.useRef<HTMLInputElement>(null)
  const dragged = React.useRef(false)
  const reduceMotion = useReducedMotion()
  const marker = React.useId()

  const move = (index: number, by: number) => {
    const next = [...views]
    const [view] = next.splice(index, 1)
    next.splice(index + by, 0, view)
    onViewsChange(next)
  }
  const remove = (index: number) => {
    const next = views.filter((_, place) => place !== index)
    onViewsChange(next)
    if (views[index].id === value) onValueChange((next[index] ?? next[index - 1]).id)
  }
  const rename = (view: SavedView, name: string) => {
    setRenaming(null)
    const text = name.trim()
    if (text && text !== view.name) onViewsChange(views.map((item) => (item.id === view.id ? { ...item, name: text } : item)))
  }

  return (
    <div data-slot="view-tabs" className={cn("@container min-w-0 text-sm", className)} {...props}>
      <div className="flex flex-wrap items-end gap-x-2 border-b @lg:flex-nowrap">
      <nav aria-label={label} className="-mb-px flex min-w-0 grow basis-full items-center overflow-x-auto [scrollbar-width:none] @lg:basis-0">
        <Reorder.Group
          as="ul"
          axis="x"
          values={views.map((view) => view.id)}
          onReorder={(ids: string[]) => {
            const next = ids.map((id) => views.find((view) => view.id === id)!)
            // Locked views keep their place at the front.
            const locked = views.filter((view) => view.locked).length
            if (next.slice(0, locked).every((view) => view.locked)) onViewsChange(next)
          }}
          className="flex items-center"
        >
          {views.map((view, index) => {
            const active = view.id === value
            const free = !view.locked
            return (
              <Reorder.Item
                key={view.id}
                value={view.id}
                dragListener={free && renaming !== view.id}
                onDragStart={() => (dragged.current = true)}
                onDragEnd={() => setTimeout(() => (dragged.current = false))}
                transition={{ type: "spring", duration: reduceMotion ? 0 : 0.35, bounce: 0.1 }}
                whileDrag={{ zIndex: 1 }}
                data-slot="view-tab"
                data-active={active ? "" : undefined}
                className="group/view relative flex h-10 shrink-0 items-center active:bg-background"
              >
                {renaming === view.id ? (
                  <input
                    ref={field}
                    autoFocus
                    aria-label="Name of the view"
                    defaultValue={view.name}
                    onFocus={(event) => event.target.select()}
                    onBlur={(event) => rename(view, event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") rename(view, event.currentTarget.value)
                      if (event.key === "Escape") setRenaming(null)
                    }}
                    className="mx-1 h-7 [field-sizing:content] min-w-16 rounded-md border border-ring bg-background px-2 font-medium outline-none ring-3 ring-ring/50"
                  />
                ) : (
                  <button
                    type="button"
                    aria-current={active ? "true" : undefined}
                    onClick={() => !dragged.current && onValueChange(view.id)}
                    onDoubleClick={() => free && setRenaming(view.id)}
                    className={cn(
                      "flex h-8 items-center gap-1.5 px-2.5 font-medium whitespace-nowrap text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset [&_svg]:size-4",
                      active && "text-foreground",
                      active && free && "pr-1"
                    )}
                  >
                    {view.icon}
                    {view.name}
                    {view.count !== undefined ? <span className="text-xs font-normal text-muted-foreground tabular-nums">{view.count.toLocaleString("en-US")}</span> : null}
                    {active && changed ? (
                      <span className="size-1.5 rounded-full bg-brand">
                        <span className="sr-only">Not saved</span>
                      </span>
                    ) : null}
                  </button>
                )}
                {active && free && renaming !== view.id ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      aria-label={`Change ${view.name}`}
                      className="mr-1 grid h-8 w-6 place-items-center text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-expanded:text-foreground"
                    >
                      <ChevronDownIcon className="size-3.5" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="min-w-40">
                      <DropdownMenuItem onClick={() => requestAnimationFrame(() => setRenaming(view.id))}>
                        <PencilIcon />
                        Rename
                      </DropdownMenuItem>
                      {onDuplicate ? (
                        <DropdownMenuItem onClick={() => onDuplicate(view)}>
                          <CopyIcon />
                          Make a copy
                        </DropdownMenuItem>
                      ) : null}
                      <DropdownMenuItem disabled={index === 0 || views[index - 1].locked} onClick={() => move(index, -1)}>
                        <ArrowLeftIcon />
                        Move left
                      </DropdownMenuItem>
                      <DropdownMenuItem disabled={index === views.length - 1} onClick={() => move(index, 1)}>
                        <ArrowRightIcon />
                        Move right
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive" disabled={views.length === 1} onClick={() => remove(index)}>
                        <Trash2Icon />
                        Delete view
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : null}
                {active ? (
                  <motion.span
                    aria-hidden
                    layoutId={reduceMotion ? undefined : marker}
                    transition={{ type: "spring", duration: 0.35, bounce: 0.1 }}
                    className="absolute inset-x-2 bottom-0 h-0.5 bg-foreground"
                  />
                ) : null}
              </Reorder.Item>
            )
          })}
        </Reorder.Group>
        {onAdd ? (
          <Button variant="ghost" size="icon" aria-label="Save as a new view" onClick={onAdd} className="mx-1 shrink-0 text-muted-foreground">
            <PlusIcon />
          </Button>
        ) : null}
      </nav>
      <AnimatePresence initial={false}>
        {changed ? (
          <motion.div
            key="unsaved"
            initial={{ opacity: 0, x: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduceMotion ? 0 : 12 }}
            transition={{ duration: 0.18 }}
            className="flex w-full shrink-0 items-center justify-end gap-1 border-t py-1.5 @lg:w-auto @lg:border-t-0 @lg:pt-0"
          >
            <Button variant="ghost" size="sm" onClick={onUndo}>
              Undo
            </Button>
            <Button size="sm" onClick={onSave}>
              Save view
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>
      </div>
    </div>
  )
}

export { ViewTabs, type SavedView }
