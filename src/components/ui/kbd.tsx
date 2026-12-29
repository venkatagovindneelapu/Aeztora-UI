"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  CornerDownLeftIcon,
  DeleteIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

const kbdVariants = cva(
  "pointer-events-none inline-flex h-5 w-fit min-w-5 shrink-0 items-center justify-center gap-1 rounded-sm px-1 font-sans text-xs font-medium whitespace-nowrap text-muted-foreground select-none in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background dark:in-data-[slot=tooltip-content]:bg-background/10 [&_svg:not([class*='size-'])]:size-3",
  {
    variants: {
      variant: {
        // See-through, so it shows on a page, a tray and a card. On a solid button it takes the button's own ink.
        default:
          "bg-foreground/7 in-[button[data-variant=brand]]:bg-brand-foreground/20 in-[button[data-variant=brand]]:text-brand-foreground in-[button[data-variant=default]]:bg-primary-foreground/15 in-[button[data-variant=default]]:text-primary-foreground/80",
        outline: "border border-input bg-background shadow-control dark:bg-input/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Kbd({
  className,
  variant,
  ...props
}: React.ComponentProps<"kbd"> & VariantProps<typeof kbdVariants>) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(kbdVariants({ variant }), className)}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

type Key = {
  /** What the key shows on Windows and Linux. */
  label: React.ReactNode
  /** What it shows on an Apple keyboard, when that differs. */
  apple?: string
  /** What a screen reader says, when the label is a symbol. */
  say?: string
  /** What it says on an Apple keyboard. */
  sayApple?: string
}

const KEYS: Record<string, Key> = {
  mod: { label: "Ctrl", apple: "⌘", sayApple: "Command" },
  ctrl: { label: "Ctrl", apple: "⌃", sayApple: "Control" },
  shift: { label: "Shift", apple: "⇧", sayApple: "Shift" },
  alt: { label: "Alt", apple: "⌥", sayApple: "Option" },
  tab: { label: "Tab" },
  escape: { label: "Esc", say: "Escape" },
  space: { label: "Space" },
  enter: { label: <CornerDownLeftIcon />, say: "Enter" },
  backspace: { label: <DeleteIcon />, say: "Backspace" },
  up: { label: <ArrowUpIcon />, say: "Up arrow" },
  down: { label: <ArrowDownIcon />, say: "Down arrow" },
  left: { label: <ArrowLeftIcon />, say: "Left arrow" },
  right: { label: <ArrowRightIcon />, say: "Right arrow" },
}

const isApple = () => /Mac|iPhone|iPad|iPod/.test(navigator.userAgent)
const never = () => () => {}

function KbdShortcut({
  keys,
  variant,
  className,
  ...props
}: Omit<React.ComponentProps<"kbd">, "children"> &
  VariantProps<typeof kbdVariants> & {
    /** The keys joined with a plus, such as `mod+shift+p`. `mod` is Command on a Mac and Ctrl elsewhere. */
    keys: string
  }) {
  // The server can't know the keyboard, so it writes the Windows and Linux names first.
  const apple = React.useSyncExternalStore(never, isApple, () => false)

  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    >
      {keys.split("+").map((key) => {
        const known: Key = KEYS[key.toLowerCase()] ?? { label: key.toUpperCase() }
        const label = (apple && known.apple) || known.label
        const spoken = (apple && known.sayApple) || known.say

        return (
          <Kbd key={key} variant={variant}>
            {spoken ? <span aria-hidden>{label}</span> : label}
            {spoken ? <span className="sr-only">{spoken}</span> : null}
          </Kbd>
        )
      })}
    </kbd>
  )
}

export { Kbd, KbdGroup, KbdShortcut, kbdVariants }
