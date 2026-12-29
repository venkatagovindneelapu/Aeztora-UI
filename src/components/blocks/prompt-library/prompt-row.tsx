"use client"

import { ChevronDownIcon, StarIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { fill } from "./blanks"
import { lastUsed, type Prompt } from "./data"

/** One prompt in the list. Open, it becomes a tray with the prompt to fill in. */
export function PromptRow({
  prompt,
  open,
  onToggle,
  onStar,
  children,
}: {
  prompt: Prompt
  open: boolean
  onToggle: () => void
  onStar: () => void
  children: React.ReactNode
}) {
  return (
    <li
      className={cn(
        open
          ? "my-2 flex flex-col gap-1 rounded-xl bg-muted p-1 text-sm ring-1 ring-foreground/5 [--tray-inset:--spacing(3)] first:mt-0"
          : "border-b px-1 last:border-b-0 has-[+[data-open]]:border-transparent"
      )}
      data-open={open || undefined}
    >
      <div className={cn("relative flex items-center gap-1.5", open ? "min-h-11" : "py-1.5")}>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`Star “${prompt.name}”`}
          aria-pressed={!!prompt.starred}
          className={cn("relative z-10 text-muted-foreground", prompt.starred && "text-foreground")}
          onClick={onStar}
        >
          <StarIcon className={cn(prompt.starred && "fill-current")} />
        </Button>
        <h2 className="min-w-0 flex-1 text-sm">
          <button
            type="button"
            aria-expanded={open}
            onClick={onToggle}
            // The whole row can be pressed.
            className="flex w-full flex-col rounded-md py-1 text-left outline-none after:absolute after:inset-0 after:rounded-lg hover:after:bg-foreground/4 focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
          >
            <span className="w-full truncate font-medium">{prompt.name}</span>
            {!open && <span className="w-full truncate font-normal text-muted-foreground">{fill(prompt.text, {})}</span>}
          </button>
        </h2>
        <span className="w-20 shrink-0 pl-3 text-sm text-muted-foreground max-sm:hidden">{prompt.tag}</span>
        <span className="w-28 shrink-0 text-right text-sm text-muted-foreground tabular-nums max-sm:hidden">
          {!!prompt.uses && <span className="sr-only">Last used: </span>}
          {lastUsed(prompt)}
        </span>
        <ChevronDownIcon
          aria-hidden="true"
          className={cn("mx-2 size-4 shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none", open && "rotate-180")}
        />
      </div>
      {open && children}
    </li>
  )
}
