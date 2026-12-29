"use client"

import * as React from "react"
import { PlusIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

type CreateMenuItem = {
  value: string
  label: string
  icon: React.ReactNode
  /** A quiet line under the name. The stack leaves it out. */
  detail?: string
  /** One letter that picks this while the menu is open. */
  shortcut?: string
}

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || /^(input|textarea|select)$/i.test(target.tagName))

/** One plus button for everything people can make. The plus turns into a cross while the list is open. */
function CreateMenu({
  items,
  onCreate,
  variant = "menu",
  label = "New",
  hotkey,
  repeat = true,
  side = "bottom",
  align = "start",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> &
  Pick<React.ComponentProps<typeof PopoverContent>, "side" | "align"> & {
    items: CreateMenuItem[]
    onCreate: (value: string) => void
    /** `menu` is a list under a normal button. `stack` raises the choices above a floating square one. */
    variant?: "menu" | "stack"
    /** The word on the button. */
    label?: string
    /** One letter that opens the menu from anywhere on the page, but not while somebody types. */
    hotkey?: string
    /** Offers the last thing again, right next to the button. */
    repeat?: boolean
  }) {
  const [open, setOpen] = React.useState(false)
  const [last, setLast] = React.useState<string | null>(null)
  const root = React.useRef<HTMLDivElement>(null)
  const list = React.useRef<HTMLDivElement>(null)
  const calm = useReducedMotion()
  const again = repeat && variant === "menu" ? items.find((item) => item.value === last) : undefined
  const stack = variant === "stack"

  function create(value: string) {
    setOpen(false)
    setLast(value)
    onCreate(value)
    if (stack) root.current?.querySelector<HTMLElement>("[data-slot=create-menu-trigger]")?.focus()
  }

  const onHotkey = React.useEffectEvent((event: KeyboardEvent) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || isTyping(event.target)) return
    if (open || event.key.toLowerCase() !== hotkey?.toLowerCase()) return
    event.preventDefault()
    setOpen(true)
  })
  React.useEffect(() => {
    if (!hotkey) return
    document.addEventListener("keydown", onHotkey)
    return () => document.removeEventListener("keydown", onHotkey)
  }, [hotkey])

  const outside = React.useEffectEvent((event: PointerEvent) => {
    if (!root.current?.contains(event.target as Node)) setOpen(false)
  })
  React.useEffect(() => {
    if (!open || !stack) return
    list.current?.querySelector<HTMLElement>("[data-row]:last-of-type")?.focus()
    document.addEventListener("pointerdown", outside)
    return () => document.removeEventListener("pointerdown", outside)
  }, [open, stack])

  function handleKeyDown(event: React.KeyboardEvent) {
    const rows = [...(list.current?.querySelectorAll<HTMLElement>("[data-row]") ?? [])]
    const at = rows.indexOf(document.activeElement as HTMLElement)
    const hit = items.find((item) => item.shortcut?.toLowerCase() === event.key.toLowerCase())
    if (hit && !event.ctrlKey && !event.metaKey) create(hit.value)
    else if (event.key === "ArrowDown") rows[(at + 1) % rows.length]?.focus()
    else if (event.key === "ArrowUp") rows[(at <= 0 ? rows.length : at) - 1]?.focus()
    else if (event.key === "Escape" && stack) {
      setOpen(false)
      root.current?.querySelector<HTMLElement>("[data-slot=create-menu-trigger]")?.focus()
    } else return
    event.preventDefault()
  }

  const plus = (
    <PlusIcon className={cn("transition-transform duration-200 ease-out motion-reduce:transition-none", open && "rotate-45")} />
  )

  if (stack)
    return (
      <div ref={root} data-slot="create-menu" data-variant="stack" className={cn("relative w-fit", className)} {...props}>
        <Button
          size="icon-lg"
          data-slot="create-menu-trigger"
          aria-label={label}
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={() => setOpen(!open)}
          className="size-12 shadow-floating [&_svg]:size-5!"
        >
          {plus}
        </Button>
        <AnimatePresence>
          {open ? (
            <div ref={list} key="stack" role="menu" aria-label={label} onKeyDown={handleKeyDown} className="absolute right-0 bottom-full flex w-max flex-col items-end gap-2 pb-3">
              {items.map((item, index) => (
                <motion.button
                  key={item.value}
                  type="button"
                  role="menuitem"
                  data-row
                  onClick={() => create(item.value)}
                  initial={calm ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  transition={calm ? { duration: 0.1 } : { type: "spring", stiffness: 520, damping: 30, delay: (items.length - 1 - index) * 0.035 }}
                  style={{ originX: 1, originY: 1 }}
                  className="group/row flex h-10 items-center gap-3 rounded-lg bg-popover pr-1 pl-3 text-sm font-medium text-popover-foreground shadow-floating ring-1 ring-foreground/10 outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/60"
                >
                  {item.label}
                  <span className="flex size-8 items-center justify-center rounded-md bg-foreground/7 [&_svg]:size-4">{item.icon}</span>
                </motion.button>
              ))}
            </div>
          ) : null}
        </AnimatePresence>
      </div>
    )

  return (
    <div ref={root} data-slot="create-menu" data-variant="menu" className={cn("flex w-fit items-center gap-px", className)} {...props}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger data-slot="create-menu-trigger" render={<Button />}>
          {plus}
          {label}
          {hotkey ? <Kbd aria-hidden className="pointer-coarse:hidden">{hotkey.toUpperCase()}</Kbd> : null}
        </PopoverTrigger>
        <PopoverContent side={side} align={align} aria-label={label} onKeyDown={handleKeyDown} initialFocus={() => list.current?.querySelector<HTMLElement>("[data-row]")} className="w-64 gap-0 p-1">
          <div ref={list}>
            {items.map((item) => (
              <button
                key={item.value}
                type="button"
                data-row
                onClick={() => create(item.value)}
                className="group/row flex w-full items-center gap-2.5 rounded-md p-1.5 text-left outline-none hover:bg-accent focus-visible:bg-accent"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-foreground/6 text-muted-foreground transition-colors duration-150 group-hover/row:bg-primary group-hover/row:text-primary-foreground group-focus-visible/row:bg-primary group-focus-visible/row:text-primary-foreground [&_svg]:size-4">
                  {item.icon}
                </span>
                <span className="grid min-w-0 flex-1 leading-tight">
                  <span className="truncate font-medium">{item.label}</span>
                  {item.detail ? <span className="truncate text-xs text-muted-foreground">{item.detail}</span> : null}
                </span>
                {item.shortcut ? <Kbd aria-hidden className="pointer-coarse:hidden">{item.shortcut.toUpperCase()}</Kbd> : null}
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>
      <AnimatePresence initial={false} mode="popLayout">
        {again ? (
          <motion.span
            key={again.value}
            initial={calm ? { opacity: 0 } : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <Button variant="outline" onClick={() => create(again.value)} aria-label={`${again.label} again`}>
              {again.icon}
              {again.label}
            </Button>
          </motion.span>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export { CreateMenu, type CreateMenuItem }
