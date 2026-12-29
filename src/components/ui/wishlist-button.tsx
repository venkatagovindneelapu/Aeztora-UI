"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { HeartIcon, PlusIcon } from "lucide-react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

type WishlistList = {
  id: string
  name: string
  /** How many things are on the list without this one. */
  count?: number
  /** A small picture in front of the name. */
  photo?: string
}

/** The heart. It fills from its middle, and a ring of short lines jumps out once. */
function Heart({ on, burst }: { on: boolean; burst: number }) {
  const calm = useReducedMotion()
  return (
    <span className="relative inline-flex size-4 items-center justify-center">
      <HeartIcon className="size-4" />
      <motion.span
        className="absolute inset-0 text-destructive"
        initial={false}
        animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }}
        transition={calm ? { duration: 0 } : on ? { type: "spring", stiffness: 520, damping: 13 } : { duration: 0.15 }}
      >
        <HeartIcon className="size-4 fill-current" />
      </motion.span>
      {burst > 0 && !calm ? (
        <svg key={burst} aria-hidden viewBox="-20 -20 40 40" className="pointer-events-none absolute size-10! overflow-visible text-destructive">
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 45})`}>
              <motion.line
                x1={0}
                x2={0}
                y1={-9}
                y2={-13}
                stroke="currentColor"
                strokeWidth={1.5}
                initial={{ y: 3, opacity: 1 }}
                animate={{ y: -5, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </g>
          ))}
        </svg>
      ) : null}
    </span>
  )
}

/** One press saves to the first list. The small panel then lets people choose other lists or start a new one. */
function WishlistButton({
  lists,
  value,
  defaultValue = [],
  onValueChange,
  onCreate,
  product = "this",
  count,
  variant = "default",
  side,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "value" | "defaultValue" | "children" | "variant"> & {
  /** The lists people can choose from. The first one gets the product on the first press. */
  lists: WishlistList[]
  /** Ids of the lists that hold the product. */
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** Makes a new list from a typed name and gives back its id. Leave it out to hide the field. */
  onCreate?: (name: string) => string
  /** Name of the product, for screen readers. */
  product?: string
  /** How many people saved it. Counts this person too. */
  count?: number
  /** `icon` is only the heart, on a surface that works on photos. */
  variant?: "default" | "icon"
  side?: "top" | "bottom" | "left" | "right"
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [open, setOpen] = React.useState(false)
  const [burst, setBurst] = React.useState(0)
  const [name, setName] = React.useState("")
  const chosen = value ?? inner
  const saved = chosen.length > 0
  const icon = variant === "icon"

  function change(next: string[]) {
    setInner(next)
    onValueChange?.(next)
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (next && !saved && lists[0]) {
          change([lists[0].id])
          setBurst(burst + 1)
        }
        setOpen(next)
      }}
    >
      <PopoverTrigger
        render={
          <Button
            data-slot="wishlist-button"
            data-saved={saved || undefined}
            variant="outline"
            size={icon ? "icon" : "default"}
            aria-label={saved ? `Saved. Choose lists for ${product}` : `Save ${product}`}
            className={cn(icon && "border-foreground/10 bg-background shadow-raised dark:bg-background dark:hover:bg-muted", className)}
            {...props}
          />
        }
      >
        <Heart on={saved} burst={burst} />
        {icon ? null : (
          <span className="grid text-left">
            {/* Both words share one cell, so the button keeps its width. */}
            <span className={cn("col-start-1 row-start-1 transition-opacity", saved && "opacity-0")}>Save</span>
            <span className={cn("col-start-1 row-start-1 transition-opacity", !saved && "opacity-0")}>Saved</span>
          </span>
        )}
        {count === undefined ? null : (
          <span className="border-l pl-2 text-muted-foreground">
            <NumberTicker value={count + (saved ? 1 : 0)} />
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent side={side} align="end" className="w-64 gap-0 p-0">
        <PopoverTitle className="border-b px-3 py-2.5" aria-live="polite">
          {saved ? `Saved in ${chosen.length} ${chosen.length === 1 ? "list" : "lists"}` : "Not saved"}
        </PopoverTitle>
        <div className="max-h-52 overflow-y-auto p-1">
          <AnimatePresence initial={false}>
            {lists.map((list) => {
              const on = chosen.includes(list.id)
              return (
                <motion.label
                  key={list.id}
                  layout="position"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex min-h-10 cursor-default items-center gap-2.5 px-2 py-1 transition-colors hover:bg-muted"
                >
                  {list.photo ? (
                    <img src={list.photo} alt="" className="size-8 object-cover ring-1 ring-foreground/10" />
                  ) : (
                    <span className="flex size-8 items-center justify-center bg-muted text-xs font-medium text-muted-foreground">{list.name.slice(0, 1)}</span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{list.name}</span>
                    <span className="block text-xs text-muted-foreground tabular-nums">{(list.count ?? 0) + (on ? 1 : 0)} saved</span>
                  </span>
                  <Checkbox
                    checked={on}
                    aria-label={list.name}
                    onCheckedChange={(next) => {
                      if (next && !saved) setBurst(burst + 1)
                      change(next ? [...chosen, list.id] : chosen.filter((id) => id !== list.id))
                    }}
                  />
                </motion.label>
              )
            })}
          </AnimatePresence>
        </div>
        {onCreate ? (
          <form
            className="flex gap-1 border-t p-2"
            onSubmit={(event) => {
              event.preventDefault()
              if (!name.trim()) return
              change([...chosen, onCreate(name.trim())])
              setName("")
            }}
          >
            <Input value={name} onChange={(event) => setName(event.target.value)} aria-label="Name of a new list" placeholder="New list" />
            <Button type="submit" variant="outline" size="icon" aria-label="Create list" disabled={!name.trim()}>
              <PlusIcon />
            </Button>
          </form>
        ) : null}
      </PopoverContent>
    </Popover>
  )
}

export { WishlistButton, type WishlistList }
