"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { BellIcon, BellOffIcon, BellRingIcon, ChevronDownIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type BellLevel = "all" | "some" | "none"

type BellLevelText = {
  /** The name of the level. */
  label: string
  /** What it means, such as "About 9 a week". */
  hint?: string
}

const ICONS = { all: BellRingIcon, some: BellIcon, none: BellOffIcon }
const TEXT: Record<BellLevel, BellLevelText> = {
  all: { label: "Every post" },
  some: { label: "Only the big ones" },
  none: { label: "None" },
}

/** How much to hear about one topic. The bell itself shows the level, and so does its name for screen readers. */
function TopicBell({
  topic,
  value,
  defaultValue = "none",
  onValueChange,
  levels = TEXT,
  showLabel = false,
  align = "end",
  variant = "outline",
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "value" | "defaultValue" | "size" | "children"> & {
  /** What the bell is for. It is part of the name of the button. */
  topic: string
  value?: BellLevel
  defaultValue?: BellLevel
  onValueChange?: (level: BellLevel) => void
  /** The words for each level. */
  levels?: Record<BellLevel, BellLevelText>
  /** Write the level next to the bell. */
  showLabel?: boolean
  /** The side of the button the menu lines up with. */
  align?: "start" | "center" | "end"
}) {
  const calm = useReducedMotion()
  const [own, setOwn] = React.useState<BellLevel>(defaultValue)
  const level = value ?? own
  const Icon = ICONS[level]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        data-slot="topic-bell"
        data-level={level}
        aria-label={`Notices about ${topic}: ${levels[level].label}`}
        className={cn("gap-1", showLabel ? "px-2.5" : "px-2", level === "none" && "text-muted-foreground", className)}
        render={<Button variant={variant} />}
        {...props}
      >
        <span className="relative grid size-4 place-items-center *:[grid-area:1/1]">
          <AnimatePresence initial={false}>
            <motion.span
              key={level}
              initial={{ opacity: 0, scale: calm ? 1 : 0.5 }}
              // The louder the level, the more the bell swings when it is chosen.
              animate={{ opacity: 1, scale: 1, rotate: calm || level === "none" ? 0 : level === "all" ? [0, 18, -16, 11, -6, 0] : [0, 9, -6, 0] }}
              exit={{ opacity: 0, scale: calm ? 1 : 0.5, transition: { duration: 0.1 } }}
              transition={{ duration: calm ? 0 : 0.2, rotate: { duration: level === "all" ? 0.7 : 0.4, ease: "easeOut" } }}
              className="grid origin-top"
            >
              <Icon />
            </motion.span>
          </AnimatePresence>
        </span>
        {showLabel ? <span className="ml-0.5">{levels[level].label}</span> : null}
        <ChevronDownIcon className="size-3.5! text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="min-w-56">
        <DropdownMenuRadioGroup
          value={level}
          onValueChange={(next: BellLevel) => {
            setOwn(next)
            onValueChange?.(next)
          }}
        >
          {(["all", "some", "none"] as const).map((name) => {
            const Mark = ICONS[name]
            return (
              <DropdownMenuRadioItem key={name} value={name} className="items-start gap-2.5 py-2">
                <Mark className="mt-0.5" />
                <span>
                  <span className="block font-medium">{levels[name].label}</span>
                  {levels[name].hint ? <span className="block text-xs text-muted-foreground">{levels[name].hint}</span> : null}
                </span>
              </DropdownMenuRadioItem>
            )
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { TopicBell, type BellLevel, type BellLevelText }
