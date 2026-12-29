"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

import { KbdShortcut } from "@/components/ui/kbd"

/** Names in a shortcut that differ from what the browser calls the key. */
const NAMES: Record<string, string> = {
  space: " ",
  up: "arrowup",
  down: "arrowdown",
  left: "arrowleft",
  right: "arrowright",
}
const MODIFIERS = ["mod", "ctrl", "shift", "alt"]

function matches(event: KeyboardEvent, shortcut: string) {
  const parts = shortcut.toLowerCase().split("+")
  const key = parts.find((part) => !MODIFIERS.includes(part)) ?? ""
  const apple = /Mac|iPhone|iPad|iPod/.test(navigator.userAgent)
  const control = parts.includes("ctrl") || (!apple && parts.includes("mod"))
  const command = apple && parts.includes("mod")
  // A sign such as "?" already needs shift on many keyboards, so shift only counts for letters.
  const shiftCounts = /^[a-z]$/.test(key) || parts.includes("shift")
  return (
    event.key.toLowerCase() === (NAMES[key] ?? key) &&
    event.ctrlKey === control &&
    event.metaKey === command &&
    event.altKey === parts.includes("alt") &&
    (!shiftCounts || event.shiftKey === parts.includes("shift"))
  )
}

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))

const faceVariants = cva(
  "relative flex size-full items-center justify-center gap-2 rounded-lg border font-medium whitespace-nowrap transition-[translate,background-color,color] duration-100 ease-out group-active/key:translate-y-[3px] group-data-pressed/key:translate-y-[3px] motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "border-foreground/15 bg-card text-card-foreground group-hover/key:bg-[color-mix(in_oklab,var(--card),var(--foreground)_5%)]",
        primary:
          "border-primary bg-primary text-primary-foreground group-hover/key:bg-[color-mix(in_oklab,var(--primary),var(--background)_12%)]",
      },
      size: {
        default: "h-8 px-2.5 text-sm",
        lg: "h-10 px-3.5 text-sm",
        cap: "size-11 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

/** A button shaped like a key. Pressing its shortcut anywhere on the page presses the button, and you see it go down. */
function KeyButton({
  shortcut,
  hint = true,
  whileTyping = false,
  variant = "default",
  size = "default",
  disabled,
  className,
  children,
  ...props
}: Omit<ButtonPrimitive.Props, "className"> &
  VariantProps<typeof faceVariants> & {
    /** The keys, joined with a plus, such as `a`, `space` or `mod+enter`. */
    shortcut: string
    /** Shows the keys next to the label. */
    hint?: boolean
    /** Also listens while somebody types in a field. Only wise together with `mod`. */
    whileTyping?: boolean
    className?: string
  }) {
  const ref = React.useRef<HTMLButtonElement>(null)
  const [pressed, setPressed] = React.useState(false)

  React.useEffect(() => {
    if (disabled) return
    let release: ReturnType<typeof setTimeout>
    let since = 0
    const down = (event: KeyboardEvent) => {
      if (event.defaultPrevented || !matches(event, shortcut)) return
      if (!whileTyping && isTyping(event.target)) return
      const button = ref.current
      // A button in a closed panel or under a dialog has no say.
      if (!button?.checkVisibility() || button.closest("[inert],[aria-hidden=true]")) return
      event.preventDefault()
      if (event.repeat) return
      clearTimeout(release)
      since = event.timeStamp
      setPressed(true)
      button.click()
    }
    // Even a very short tap stays visible for a moment.
    const up = (event?: Event) => {
      const held = event ? event.timeStamp - since : 0
      clearTimeout(release)
      release = setTimeout(() => setPressed(false), Math.max(0, 140 - held))
    }
    const leave = () => up()
    window.addEventListener("keydown", down)
    window.addEventListener("keyup", up)
    window.addEventListener("blur", leave)
    return () => {
      clearTimeout(release)
      window.removeEventListener("keydown", down)
      window.removeEventListener("keyup", up)
      window.removeEventListener("blur", leave)
    }
  }, [shortcut, disabled, whileTyping])

  const keys = (
    <KbdShortcut
      keys={shortcut}
      className={cn(
        "*:transition-colors *:duration-100",
        variant === "primary" &&
          "*:bg-primary-foreground/15 *:text-primary-foreground/80",
        pressed && "*:bg-brand! *:text-brand-foreground!"
      )}
    />
  )

  return (
    <ButtonPrimitive
      ref={ref}
      data-slot="key-button"
      data-pressed={pressed ? "" : undefined}
      disabled={disabled}
      aria-keyshortcuts={shortcut.replace(/\bmod\b/, "Control").replace(/\bspace\b/, "Space")}
      className={cn(
        // The side of the key: a strip of 3px that the face covers when it goes down.
        "group/key relative inline-flex shrink-0 rounded-lg pb-[3px] outline-none select-none before:absolute before:inset-x-0 before:top-1.5 before:bottom-0 before:rounded-lg before:border before:border-foreground/15 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
        variant === "primary"
          ? "before:bg-[color-mix(in_oklab,var(--primary),var(--background)_45%)]"
          : "before:bg-[color-mix(in_oklab,var(--card),var(--foreground)_16%)]",
        className
      )}
      {...props}
    >
      <span className={cn(faceVariants({ variant, size }), pressed && size === "cap" && "text-brand")}>
        {children}
        {hint && size !== "cap" ? keys : null}
      </span>
    </ButtonPrimitive>
  )
}

export { KeyButton }
