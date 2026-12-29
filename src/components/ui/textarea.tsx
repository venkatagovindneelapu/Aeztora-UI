"use client"

import * as React from "react"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "@/lib/utils"

const box =
  "rounded-lg border border-input bg-transparent text-sm text-foreground shadow-control transition-[color,background-color,border-color,box-shadow] outline-none pointer-coarse:text-base dark:bg-input/30"

/** `field-sizing` does the growing in CSS. This covers browsers that don't have it yet. */
function fitHeight(node: HTMLTextAreaElement | null) {
  if (!node || CSS.supports("field-sizing", "content")) return
  node.style.height = "auto"
  node.style.height = `${node.scrollHeight + node.offsetHeight - node.clientHeight}px`
}

type TextareaProps = React.ComponentProps<"textarea"> & {
  /** Grow with the text. Turn it off for a fixed box that scrolls. */
  autoGrow?: boolean
  /** Stop growing after this many lines, then scroll. */
  maxRows?: number
  /** Show how many characters are used, inside the box. Reads `maxLength` for the total. */
  showCount?: boolean
  /** Let people type past `maxLength`. The count turns red instead of cutting the text off. */
  softLimit?: boolean
}

function Textarea({ showCount = false, ...props }: TextareaProps) {
  return showCount ? (
    <CountedTextarea {...props} />
  ) : (
    <TextareaControl {...props} />
  )
}

function TextareaControl({
  className,
  ref,
  autoGrow = true,
  maxRows,
  softLimit = false,
  maxLength,
  rows,
  style,
  value,
  bare = false,
  ...props
}: Omit<TextareaProps, "showCount"> & { bare?: boolean }) {
  const inner = React.useRef<HTMLTextAreaElement>(null)

  React.useLayoutEffect(() => {
    if (autoGrow) fitHeight(inner.current)
  }, [autoGrow, value])

  return useRender({
    defaultTagName: "textarea",
    ref: [inner, ...(ref ? [ref] : [])],
    props: {
      "data-slot": "textarea",
      className: cn(
        "flex w-full scroll-py-2 px-2.5 py-2 placeholder:text-muted-foreground",
        autoGrow ? "field-sizing-content" : "field-sizing-fixed",
        rows ? "min-h-[calc(var(--rows)*1lh+--spacing(4)+2px)]" : "min-h-16",
        maxRows && "resize-none max-h-[calc(var(--max-rows)*1lh+--spacing(4)+2px)]",
        bare
          ? "flex-1 resize-none bg-transparent outline-none"
          : cn(
              box,
              "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 disabled:shadow-none aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
            ),
        className
      ),
      style: {
        "--rows": rows,
        "--max-rows": maxRows,
        ...style,
      } as React.CSSProperties,
      rows,
      value,
      maxLength: softLimit ? undefined : maxLength,
      ...props,
      onInput: (event: React.InputEvent<HTMLTextAreaElement>) => {
        if (autoGrow) fitHeight(event.currentTarget)
        props.onInput?.(event)
      },
    },
  })
}

function CountedTextarea({
  className,
  maxLength,
  softLimit = false,
  value,
  defaultValue,
  onChange,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}: Omit<TextareaProps, "showCount">) {
  const boxRef = React.useRef<HTMLDivElement>(null)
  const countId = React.useId()
  const [typed, setTyped] = React.useState(() => String(defaultValue ?? ""))
  const used = (value === undefined ? typed : String(value)).length
  const left = maxLength === undefined ? undefined : maxLength - used
  const over = left !== undefined && left < 0

  // A form reset empties the textarea without a change event.
  React.useEffect(() => {
    const form = boxRef.current?.querySelector("textarea")?.form
    const reset = () => setTyped(String(defaultValue ?? ""))
    form?.addEventListener("reset", reset)
    return () => form?.removeEventListener("reset", reset)
  }, [defaultValue])

  return (
    <div
      ref={boxRef}
      data-slot="textarea-box"
      className={cn(
        box,
        "flex w-full flex-col has-[textarea:disabled]:cursor-not-allowed has-[textarea:disabled]:bg-input/50 has-[textarea:disabled]:opacity-50 has-[textarea:disabled]:shadow-none has-[textarea:focus-visible]:border-ring has-[textarea:focus-visible]:ring-3 has-[textarea:focus-visible]:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40",
        className
      )}
    >
      <TextareaControl
        bare
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        softLimit={softLimit}
        aria-describedby={[describedBy, countId].filter(Boolean).join(" ")}
        aria-invalid={invalid ?? (over || undefined)}
        onChange={(event) => {
          setTyped(event.target.value)
          onChange?.(event)
        }}
        {...props}
      />
      <div
        id={countId}
        data-slot="textarea-count"
        aria-live={left !== undefined && left <= 20 ? "polite" : "off"}
        className={cn(
          "pointer-events-none self-end px-2.5 pb-1.5 text-xs text-muted-foreground tabular-nums",
          over && "font-medium text-destructive"
        )}
      >
        <span aria-hidden="true">
          {over
            ? `${-left} over the limit`
            : maxLength === undefined
              ? used
              : `${used}/${maxLength}`}
        </span>
        <span className="sr-only">
          {over
            ? `${-left} characters over the limit`
            : left === undefined
              ? `${used} characters`
              : `${left} characters left`}
        </span>
      </div>
    </div>
  )
}

export { Textarea }
