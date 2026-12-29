"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const NAMES: Record<string, { show: string; apple?: string; say?: string }> = {
  mod: { show: "Ctrl", apple: "⌘", say: "Control or Command" },
  ctrl: { show: "Ctrl", apple: "⌃", say: "Control" },
  shift: { show: "Shift", apple: "⇧" },
  alt: { show: "Alt", apple: "⌥" },
  enter: { show: "Enter", apple: "↵" },
  escape: { show: "Esc", say: "Escape" },
  space: { show: "Space" },
  up: { show: "↑", say: "Up arrow" },
  down: { show: "↓", say: "Down arrow" },
  left: { show: "←", say: "Left arrow" },
  right: { show: "→", say: "Right arrow" },
}

const isApple = () => /Mac|iPhone|iPad|iPod/.test(navigator.userAgent)
const never = () => () => {}

/** The names this component uses for what the browser reports. */
function nameOf(event: KeyboardEvent) {
  const key = event.key.toLowerCase()
  if (key === " ") return "space"
  return key.replace(/^arrow/, "")
}

const keyHintVariants = cva(
  "group/hint inline-flex cursor-pointer items-center rounded-lg text-left outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "gap-2 text-xs [--key:1.625rem] [--drop:2px]",
        default: "gap-2.5 text-sm [--key:2.125rem] [--drop:3px]",
        lg: "gap-3.5 text-base [--key:3.25rem] [--drop:5px]",
      },
    },
    defaultVariants: { size: "default" },
  }
)

/** A row of shortcuts. */
function KeyHints({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="key-hints" className={cn("flex flex-wrap items-center gap-x-6 gap-y-3", className)} {...props} />
}

/**
 * A shortcut drawn as keys that listen. Each cap goes down while its key is held,
 * and the shortcut runs when all of them are. A press with the pointer does the same.
 */
function KeyHint({
  keys,
  onTrigger,
  done = false,
  size,
  className,
  children,
  disabled,
  ...props
}: Omit<React.ComponentProps<"button">, "onClick"> &
  VariantProps<typeof keyHintVariants> & {
    /** The keys joined with a plus, such as `shift+r`. `mod` is Command on a Mac and Ctrl elsewhere. */
    keys: string
    /** What the shortcut does. */
    onTrigger?: () => void
    /** Shows a tick in place of the last cap, for lessons and lists. */
    done?: boolean
  }) {
  // The server can't know the keyboard, so it writes the Windows and Linux names first.
  const apple = React.useSyncExternalStore(never, isApple, () => false)
  const [down, setDown] = React.useState<string[]>([])
  const run = React.useRef(onTrigger)
  React.useEffect(() => {
    run.current = onTrigger
  })
  const list = React.useMemo(() => keys.toLowerCase().split("+"), [keys])

  React.useEffect(() => {
    if (disabled) return
    const mods = (event: KeyboardEvent) =>
      list.filter(
        (key) =>
          (key === "mod" && (apple ? event.metaKey : event.ctrlKey)) ||
          (key === "ctrl" && event.ctrlKey) ||
          (key === "shift" && event.shiftKey) ||
          (key === "alt" && event.altKey)
      )
    const press = (event: KeyboardEvent) => {
      const held = mods(event)
      const typing = (event.target as HTMLElement | null)?.closest?.("input, textarea, select, [contenteditable=true]")
      if (typing && !held.length) return
      const key = nameOf(event)
      const mine = list.includes(key) && !["ctrl", "shift", "alt"].includes(key)
      setDown(mine ? [...held, key] : held)
      const extra = (event.metaKey || event.ctrlKey || event.altKey) && !held.length
      if (!mine || extra || event.repeat || event.defaultPrevented || held.length + 1 !== list.length) return
      if (!run.current) return
      event.preventDefault()
      run.current()
    }
    const release = (event: KeyboardEvent) => {
      const held = mods(event)
      const key = nameOf(event)
      // A Mac never reports letters let go while Command is held, so letting go of anything frees them.
      setDown((now) => now.filter((one) => held.includes(one) || (one !== key && !/meta|control/.test(key) && !["mod", "ctrl", "shift", "alt"].includes(one))))
    }
    const clear = () => setDown([])
    window.addEventListener("keydown", press)
    window.addEventListener("keyup", release)
    window.addEventListener("blur", clear)
    return () => {
      window.removeEventListener("keydown", press)
      window.removeEventListener("keyup", release)
      window.removeEventListener("blur", clear)
    }
  }, [apple, disabled, list])

  return (
    <button
      type="button"
      data-slot="key-hint"
      data-done={done ? "" : undefined}
      disabled={disabled}
      onClick={() => run.current?.()}
      className={cn(keyHintVariants({ size }), className)}
      {...props}
    >
      <span className="flex shrink-0 items-end gap-1">
        {list.map((key) => {
          const known = NAMES[key]
          const show = (apple && known?.apple) || known?.show || key.toUpperCase()
          return (
            <kbd
              key={key}
              data-slot="key-hint-key"
              data-down={down.includes(key) ? "" : undefined}
              // The dark edge below is the side of the key. The cap sinks into it.
              className="group/key relative inline-flex h-[calc(var(--key)+var(--drop))] min-w-(--key) rounded-md bg-[color-mix(in_oklab,var(--card),var(--foreground)_22%)] font-sans"
            >
              <span
                className={cn(
                  "flex h-(--key) w-full items-center justify-center rounded-md border border-[color-mix(in_oklab,var(--card),var(--foreground)_22%)] bg-card px-[calc(var(--key)*0.26)] text-[0.92em] leading-none font-medium text-foreground transition-transform duration-100 ease-out group-active/hint:translate-y-(--drop) group-data-down/key:translate-y-(--drop) group-data-down/key:bg-muted motion-reduce:transition-none",
                  show.length > 1 ? "text-[0.8em]" : ""
                )}
              >
                <span aria-hidden={known?.say ? true : undefined}>{show}</span>
                {known?.say ? <span className="sr-only">{known.say}</span> : null}
              </span>
            </kbd>
          )
        })}
      </span>
      {children ? (
        <span className="text-muted-foreground transition-colors group-hover/hint:text-foreground group-data-done/hint:text-foreground">{children}</span>
      ) : null}
      {done ? (
        <span className="inline-flex size-4 items-center justify-center text-success transition-[scale,opacity] duration-200 starting:scale-50 starting:opacity-0">
          <CheckIcon className="size-full" />
          <span className="sr-only">Done</span>
        </span>
      ) : null}
    </button>
  )
}

export { KeyHint, KeyHints, keyHintVariants }
