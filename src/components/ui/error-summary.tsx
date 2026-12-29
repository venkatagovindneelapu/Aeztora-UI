"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowDownRightIcon, CheckIcon, ChevronDownIcon, ChevronUpIcon, CircleAlertIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"

type FormError = {
  /** The `id` of the field on the page. The line jumps there. */
  id: string
  /** The name of the field, as people see it. */
  label: string
  /** What is wrong and how to fix it. */
  message: string
}

/** Scrolls to the field and puts the cursor in it. */
function jumpTo(id: string, calm: boolean) {
  const field = document.getElementById(id)
  if (!field) return
  field.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" })
  const target = field.matches("input, select, textarea, button, [tabindex]") ? field : field.querySelector<HTMLElement>("input, select, textarea, button, [tabindex]")
  target?.focus({ preventScroll: true })
}

function ErrorSummary({
  errors,
  variant = "list",
  title,
  doneTitle = "Everything is fixed",
  autoFocus = false,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  /** The errors that are left. Take one out once its field is right, and its line is ticked off. */
  errors: FormError[]
  /** `list` shows every error. `compact` shows one at a time with buttons to go through them. */
  variant?: "list" | "compact"
  /** The headline. It gets the number that is left. */
  title?: (left: number) => string
  /** The headline when nothing is left. */
  doneTitle?: string
  /** Moves focus here when it appears, so screen readers hear it right after a failed save. */
  autoFocus?: boolean
}) {
  const calm = useReducedMotion()
  const root = React.useRef<HTMLElement>(null)
  const [known, setKnown] = React.useState(errors)
  const [at, setAt] = React.useState(0)

  // Remembers every error it has seen, so a fixed one can be shown as fixed.
  const fresh = errors.filter((error) => known.find((item) => item.id === error.id)?.message !== error.message)
  if (fresh.length) {
    setKnown([
      ...known.map((item) => fresh.find((error) => error.id === item.id) ?? item),
      ...fresh.filter((error) => !known.some((item) => item.id === error.id)),
    ])
  }

  React.useEffect(() => {
    if (autoFocus) root.current?.focus()
  }, [autoFocus])

  const left = errors.length
  const done = left === 0 && known.length > 0
  const headline = done ? doneTitle : title ? title(left) : left === 1 ? "One thing to fix" : `${left} things to fix`
  if (!known.length) return null

  const badge = (
    <span
      aria-hidden
      className={cn("grid size-6 shrink-0 place-items-center transition-colors [&_svg]:size-4", done ? "text-success" : "text-destructive")}
    >
      {done ? <CheckIcon className="animate-in duration-200 zoom-in-50 motion-reduce:animate-none" /> : <CircleAlertIcon />}
    </span>
  )

  if (variant === "compact") {
    const index = Math.min(at, Math.max(0, left - 1))
    const current = errors[index]
    const step = (by: number) => {
      const next = (index + by + left) % left
      setAt(next)
      jumpTo(errors[next].id, calm)
    }
    return (
      <section
        ref={root}
        tabIndex={-1}
        data-slot="error-summary"
        aria-label={headline}
        className={cn("flex min-h-11 w-full min-w-0 items-center gap-2 rounded-lg border bg-card py-1.5 pr-1.5 pl-3 text-sm shadow-raised outline-none", className)}
        {...props}
      >
        {badge}
        <span aria-live="polite" className="min-w-0 flex-1 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current?.id ?? "done"}
              className="block truncate"
              initial={{ opacity: 0, y: calm ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: calm ? 0 : -8 }}
              transition={{ duration: 0.14 }}
            >
              {current ? (
                <>
                  <span className="font-medium">{current.label}.</span> <span className="text-muted-foreground">{current.message}</span>
                </>
              ) : (
                <span className="font-medium">{doneTitle}</span>
              )}
            </motion.span>
          </AnimatePresence>
        </span>
        {current ? (
          <span className="flex shrink-0 items-center gap-1">
            <span className="px-1 text-xs text-muted-foreground tabular-nums">
              {index + 1} of {left}
            </span>
            <Button type="button" variant="outline" size="icon" aria-label="Error before this one" onClick={() => step(-1)}>
              <ChevronUpIcon />
            </Button>
            <Button type="button" variant="outline" size="icon" aria-label="Next error" onClick={() => step(1)}>
              <ChevronDownIcon />
            </Button>
          </span>
        ) : null}
      </section>
    )
  }

  return (
    <section
      ref={root}
      tabIndex={-1}
      data-slot="error-summary"
      data-done={done || undefined}
      aria-label={headline}
      className={cn("w-full min-w-0 overflow-hidden rounded-xl border bg-card text-sm shadow-raised outline-none", className)}
      {...props}
    >
      <div className="flex items-center gap-2 px-3 pt-3 pb-2">
        {badge}
        <h3 aria-live="polite" className="min-w-0 flex-1 font-heading font-medium">
          {headline}
        </h3>
        <span className="text-xs text-muted-foreground tabular-nums">
          {known.length - left} of {known.length}
        </span>
      </div>
      <div aria-hidden className="mx-3 flex gap-1">
        {known.map((item, index) => (
          <span key={item.id} className="h-0.5 flex-1 overflow-hidden bg-foreground/10">
            <span
              className={cn("block h-full origin-left bg-success transition-transform duration-300 ease-out motion-reduce:transition-none", index < known.length - left ? "scale-x-100" : "scale-x-0")}
            />
          </span>
        ))}
      </div>
      <ul className="p-1.5">
        {known.map((item) => {
          const open = errors.find((error) => error.id === item.id)
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => jumpTo(item.id, calm)}
                className="group/error flex w-full items-start gap-3 rounded-lg px-2 py-2 text-left transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span
                  aria-hidden
                  className={cn(
                    "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border transition-colors duration-200",
                    open ? "border-destructive" : "border-success bg-success text-background"
                  )}
                >
                  {open ? <span className="size-1.5 rounded-full bg-destructive" /> : <CheckIcon className="size-3 animate-in duration-200 zoom-in-0 motion-reduce:animate-none" />}
                </span>
                <span className={cn("min-w-0 flex-1 transition-opacity duration-300", !open && "opacity-60")}>
                  <span className="relative inline-block font-medium">
                    {item.label}
                    <span
                      aria-hidden
                      className={cn("absolute inset-x-0 top-1/2 h-px origin-left bg-current transition-transform duration-300 ease-out motion-reduce:transition-none", open ? "scale-x-0" : "scale-x-100")}
                    />
                    {open ? null : <span className="sr-only">, fixed</span>}
                  </span>
                  <span className="block text-muted-foreground">{item.message}</span>
                </span>
                <ArrowDownRightIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover/error:opacity-100 group-focus-visible/error:opacity-100" />
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export { ErrorSummary, type FormError }
