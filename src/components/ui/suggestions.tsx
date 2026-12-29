"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

import { ArrowRightIcon } from "lucide-react"

const suggestionsVariants = cva("group/suggestions w-full min-w-0 text-sm", {
  variants: {
    variant: {
      chips: "flex flex-wrap gap-1.5",
      rows: "flex flex-col divide-y overflow-hidden rounded-lg bg-card text-card-foreground shadow-raised ring-1 ring-foreground/10",
      cards: "grid gap-2 sm:grid-cols-2",
    },
  },
  defaultVariants: {
    variant: "chips",
  },
})

const suggestionVariants = cva(
  "group/suggestion min-w-0 text-left transition-[background-color,border-color,color,translate] outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        chips:
          "inline-flex h-8 max-w-full shrink-0 items-center gap-1.5 rounded-sm border border-input bg-background px-3 shadow-control hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px dark:bg-input/30 dark:hover:bg-input/50",
        rows: "flex w-full items-center gap-3 px-3 py-2.5 hover:bg-muted/60 focus-visible:bg-muted focus-visible:inset-ring-2 focus-visible:inset-ring-ring",
        cards:
          "flex h-full flex-col gap-2 rounded-xl bg-card p-3 text-card-foreground shadow-raised ring-1 ring-foreground/10 hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px",
      },
    },
    defaultVariants: {
      variant: "chips",
    },
  }
)

type SuggestionsVariant = NonNullable<
  VariantProps<typeof suggestionsVariants>["variant"]
>

const SuggestionsContext = React.createContext<{
  variant: SuggestionsVariant
  onPick?: (text: string) => void
}>({ variant: "chips" })

/** A group of prompt ideas. Give it a name with aria-label or aria-labelledby. */
function Suggestions({
  className,
  variant = "chips",
  scroll = false,
  onPick,
  ...props
}: React.ComponentProps<"div"> & {
  /** Chips for short ideas, rows for full sentences, cards for a first screen. */
  variant?: SuggestionsVariant
  /** Keep chips on one line and scroll sideways instead of wrapping. */
  scroll?: boolean
  /** Called with the text of the idea someone picks. */
  onPick?: (text: string) => void
}) {
  const context = React.useMemo(() => ({ variant, onPick }), [variant, onPick])

  return (
    <SuggestionsContext.Provider value={context}>
      <div
        data-slot="suggestions"
        data-variant={variant}
        role="group"
        className={cn(
          suggestionsVariants({ variant }),
          scroll &&
            "-m-1 w-[calc(100%+(--spacing(2)))] scroll-fade-x scrollbar-none scroll-px-1 flex-nowrap overflow-x-auto overscroll-x-contain p-1",
          className
        )}
        {...props}
      />
    </SuggestionsContext.Provider>
  )
}

function Suggestion({
  className,
  children,
  value,
  icon,
  description,
  onClick,
  ...props
}: Omit<React.ComponentProps<"button">, "value"> & {
  /** The prompt to use when it differs from the words on the button, or when those are not plain text. */
  value?: string
  /** Icon before the words. */
  icon?: React.ReactNode
  /** A second line. Shown in rows and cards. */
  description?: React.ReactNode
}) {
  const { variant, onPick } = React.useContext(SuggestionsContext)

  return (
    <button
      type="button"
      data-slot="suggestion"
      className={cn(suggestionVariants({ variant }), className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        onPick?.(value ?? (typeof children === "string" ? children : ""))
      }}
      {...props}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className="flex shrink-0 text-muted-foreground group-hover/suggestion:text-foreground"
        >
          {icon}
        </span>
      ) : null}
      <span
        className={cn(
          "min-w-0",
          variant === "chips" && "truncate",
          variant === "rows" && "flex-1"
        )}
      >
        <span
          className={cn(
            variant !== "chips" && "block text-pretty",
            description && "font-medium"
          )}
        >
          {children}
        </span>
        {description && variant !== "chips" ? (
          <span className="mt-0.5 block text-pretty text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
      {variant === "rows" ? (
        <ArrowRightIcon
          aria-hidden="true"
          className="text-muted-foreground opacity-0 transition-opacity group-hover/suggestion:opacity-100 group-focus-visible/suggestion:opacity-100"
        />
      ) : null}
    </button>
  )
}

export { Suggestion, Suggestions }
