"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type FloatingInputProps = Omit<React.ComponentProps<"input">, "size"> & {
  /** The name of the field. It waits inside the box and moves up when the field is used. */
  label: string
  /** `outline` opens the border for the label. `filled` keeps the label inside a grey box. */
  variant?: "outline" | "filled"
  /** Help under the field. An error takes its place. */
  hint?: React.ReactNode
  /** What is wrong and how to fix it. Also marks the field as invalid. */
  error?: React.ReactNode
  /** An icon at the start of the field. */
  icon?: React.ReactNode
  /** Something at the end of the field, such as a unit or a small button. */
  action?: React.ReactNode
}

/** True while the label belongs on top: the field has focus, holds text, or was filled by the browser. */
const up = {
  label:
    "group-has-[input:focus]/floating:-translate-y-(--lift) group-has-[input:focus]/floating:scale-80 group-has-[input:not(:placeholder-shown)]/floating:-translate-y-(--lift) group-has-[input:not(:placeholder-shown)]/floating:scale-80 group-has-[input:autofill]/floating:-translate-y-(--lift) group-has-[input:autofill]/floating:scale-80",
  outline:
    "group-has-[input:focus]/floating:translate-x-(--slide) group-has-[input:not(:placeholder-shown)]/floating:translate-x-(--slide) group-has-[input:autofill]/floating:translate-x-(--slide)",
  gap: "group-has-[input:focus]/floating:max-w-full group-has-[input:not(:placeholder-shown)]/floating:max-w-full group-has-[input:autofill]/floating:max-w-full",
}

function FloatingInput({
  label,
  variant = "outline",
  hint,
  error,
  icon,
  action,
  id,
  className,
  disabled,
  required,
  placeholder,
  "aria-describedby": describedBy,
  ...props
}: FloatingInputProps) {
  const ownId = React.useId()
  const fieldId = id ?? ownId
  const noteId = `${fieldId}-note`
  const note = error || hint
  const filled = variant === "filled"

  return (
    <div data-slot="floating-input" data-variant={variant} className={cn("grid w-full min-w-0", className)}>
      <div
        data-invalid={error ? "" : undefined}
        className={cn(
          "group/floating relative flex h-12 min-w-0 items-center rounded-lg text-sm [--slide:0px]",
          icon ? "[--start:--spacing(10)]" : "[--start:--spacing(3)]",
          icon && !filled && "[--slide:--spacing(-7)]",
          disabled && "opacity-50",
          filled
            ? "bg-muted shadow-[inset_0_-1px_0_var(--input)] transition-[background-color,box-shadow] [--lift:--spacing(2.5)] hover:bg-accent has-[input:focus-visible]:bg-accent has-[input:focus-visible]:shadow-[inset_0_-2px_0_var(--ring)] data-invalid:shadow-[inset_0_-2px_0_var(--destructive)]"
            : "[--lift:--spacing(6)]"
        )}
      >
        {/* The border is a fieldset, so the gap for the label is a real gap and works on any background. */}
        {filled ? null : (
          <fieldset
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-2 bottom-0 min-w-0 rounded-lg border border-input px-2 transition-[border-color,box-shadow] group-hover/floating:border-foreground/30 group-has-[input:focus-visible]/floating:border-ring group-data-invalid/floating:border-destructive"
          >
            <legend
              className={cn(
                "invisible h-4 max-w-0 overflow-hidden text-xs whitespace-nowrap transition-[max-width] duration-100 motion-reduce:transition-none",
                up.gap
              )}
            >
              <span className="px-1">
                {label}
                {required ? " *" : null}
              </span>
            </legend>
          </fieldset>
        )}

        {icon ? (
          <span
            aria-hidden
            className="pointer-events-none absolute left-3 text-muted-foreground transition-colors group-has-[input:focus]/floating:text-foreground [&_svg:not([class*='size-'])]:size-4"
          >
            {icon}
          </span>
        ) : null}

        <label
          htmlFor={fieldId}
          className={cn(
            "pointer-events-none absolute left-(--start) max-w-[calc(100%-var(--start)-var(--spacing)*3)] origin-left truncate text-muted-foreground transition-[translate,scale,color] duration-200 ease-out group-has-[input:focus]/floating:text-foreground group-data-invalid/floating:text-destructive! motion-reduce:transition-none",
            up.label,
            !filled && up.outline
          )}
        >
          {label}
          {required ? <span aria-hidden> *</span> : null}
        </label>

        <input
          id={fieldId}
          data-slot="floating-input-control"
          disabled={disabled}
          required={required}
          // The label moves by asking whether the placeholder is showing, so there is always one.
          placeholder={placeholder ?? " "}
          aria-invalid={error ? true : undefined}
          aria-describedby={[describedBy, note && noteId].filter(Boolean).join(" ") || undefined}
          className={cn(
            "h-full w-full min-w-0 rounded-lg bg-transparent pr-3 pl-(--start) text-foreground outline-none autofill:bg-clip-text placeholder:text-muted-foreground placeholder:opacity-0 placeholder:transition-opacity focus:placeholder:opacity-70 pointer-coarse:text-base",
            filled && "pt-4"
          )}
          {...props}
        />

        {action ? (
          <span data-slot="floating-input-action" className="flex shrink-0 items-center gap-1 pr-2 text-muted-foreground">
            {action}
          </span>
        ) : null}
      </div>

      {/* The row opens with grid rows, so the message can be any height. */}
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none",
          note ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <p
          id={noteId}
          aria-live="polite"
          className={cn("min-h-0 overflow-hidden px-3 text-xs/5 text-muted-foreground", error && "text-destructive")}
        >
          {note ? <span className="block pt-1">{note}</span> : null}
        </p>
      </div>
    </div>
  )
}

export { FloatingInput }
