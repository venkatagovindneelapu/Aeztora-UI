"use client"

import * as React from "react"
import { CheckIcon, CopyIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"

/** Copies with the clipboard API, and falls back for pages without https and for older browsers. */
async function writeText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const focused = document.activeElement as HTMLElement | null
    const area = document.createElement("textarea")
    area.value = text
    area.readOnly = true
    area.style.cssText = "position:fixed;top:0;opacity:0"
    // Inside a dialog, focus may not leave it, so the helper field goes in there too.
    const parent = focused?.closest("[role=dialog]") ?? document.body
    parent.append(area)
    area.select()
    const copied = document.execCommand("copy")
    area.remove()
    focused?.focus()
    return copied
  }
}

type CopyStatus = "idle" | "copied" | "failed"

const icons = [
  { status: "idle", icon: CopyIcon, className: "" },
  { status: "copied", icon: CheckIcon, className: "text-success" },
  { status: "failed", icon: XIcon, className: "text-destructive" },
] as const

function CopyButton({
  value,
  copiedText = "Copied",
  failedText = "Couldn't copy",
  resetAfter = 2000,
  onCopied,
  variant = "ghost",
  size,
  children,
  "aria-label": label,
  onClick,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "value" | "children"> & {
  /** The text to copy, or a function that makes it when the button is pressed. */
  value: string | (() => string | Promise<string>)
  /** Visible words, such as "Copy link". Without them the button shows only the icon. */
  children?: React.ReactNode
  /** Shown and announced after copying. */
  copiedText?: string
  /** Shown and announced when the browser refuses. */
  failedText?: string
  /** How long the result stays, in milliseconds. */
  resetAfter?: number
  /** Called with the text once it is on the clipboard. */
  onCopied?: (text: string) => void
}) {
  const [status, setStatus] = React.useState<CopyStatus>("idle")
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)

  React.useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    clearTimeout(timer.current)
    let copied = false
    try {
      const text = typeof value === "function" ? await value() : value
      copied = await writeText(text)
      if (copied) onCopied?.(text)
    } catch {
      copied = false
    }
    setStatus(copied ? "copied" : "failed")
    timer.current = setTimeout(() => setStatus("idle"), resetAfter)
  }

  const isPlain = variant === "ghost" || variant === "outline" || variant === "link"
  const result =
    status === "copied" ? copiedText : status === "failed" ? failedText : ""

  return (
    <>
      <Button
        data-slot="copy-button"
        data-status={status}
        variant={variant}
        size={size ?? (children ? "default" : "icon")}
        aria-label={label ?? (children ? undefined : "Copy")}
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented) copy()
        }}
        {...props}
      >
        <span
          data-icon={children ? "inline-start" : undefined}
          className="grid place-items-center *:[grid-area:1/1]"
        >
          {icons.map(({ status: name, icon: Icon, className }) => (
            <Icon
              key={name}
              aria-hidden
              className={cn(
                "transition-[opacity,scale] duration-150 motion-reduce:transition-none",
                status !== name && "scale-50 opacity-0",
                // Green and red cannot be read on a filled button, so the icon keeps the text colour there.
                isPlain && className
              )}
            />
          ))}
        </span>
        {children ? (
          // The first words keep their place while the result shows, so the button never gets narrower.
          <span className="grid text-left *:[grid-area:1/1]">
            <span className={cn(result && "opacity-0")}>{children}</span>
            {result ? <span aria-hidden>{result}</span> : null}
          </span>
        ) : null}
      </Button>
      <span role="status" className="sr-only">
        {result}
      </span>
    </>
  )
}

export { CopyButton }
