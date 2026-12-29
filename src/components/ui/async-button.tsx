"use client"

import * as React from "react"
import { CheckIcon, RotateCwIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

type AsyncStatus = "idle" | "pending" | "done" | "failed"

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Runs the work and says where it is. A fast answer still shows for `minPending`, so nothing flickers. */
function useAsyncStatus({
  onAction,
  onFailed,
  resetAfter,
  minPending,
}: {
  onAction?: () => unknown
  onFailed?: (error: unknown) => void
  resetAfter: number
  minPending: number
}) {
  const [status, setStatus] = React.useState<AsyncStatus>("idle")
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const mounted = React.useRef(false)

  React.useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      clearTimeout(timer.current)
    }
  }, [])

  async function run() {
    if (!onAction || status === "pending") return
    clearTimeout(timer.current)
    setStatus("pending")
    let next: AsyncStatus = "done"
    const pause = wait(minPending)
    try {
      await onAction()
    } catch (error) {
      next = "failed"
      onFailed?.(error)
    }
    await pause
    if (!mounted.current) return
    setStatus(next)
    // A failure stays until somebody presses again: people may have looked away.
    if (next === "done")
      timer.current = setTimeout(() => setStatus("idle"), resetAfter)
  }

  return { status, run }
}

/** Follows the width of its content, and glides there when the content changes. */
function SmoothWidth({ children }: { children: React.ReactNode }) {
  const [width, setWidth] = React.useState<number>()

  const measure = React.useCallback((node: HTMLSpanElement | null) => {
    if (!node) return
    // This size ignores scaling, so a dialog that zooms in doesn't throw it off.
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.borderBoxSize[0].inlineSize)
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <span
      style={{ width }}
      className="inline-flex justify-center gap-[inherit] overflow-clip transition-[width] duration-200 ease-out motion-reduce:transition-none"
    >
      <span ref={measure} className="inline-flex w-max shrink-0 gap-[inherit]">
        {children}
      </span>
    </span>
  )
}

function AsyncButton({
  onAction,
  onFailed,
  status: controlledStatus,
  pendingText = "Working",
  doneText = "Done",
  failedText = "Try again",
  resetAfter = 2000,
  minPending = 400,
  variant = "default",
  size = "default",
  disabled,
  className,
  children,
  onClick,
  ...props
}: React.ComponentProps<typeof Button> & {
  /** The work to do. Return a promise and the button follows it. */
  onAction?: () => unknown
  /** Called with the error when the work fails. */
  onFailed?: (error: unknown) => void
  /** Set this yourself when the work happens elsewhere, such as in a form's submit handler. */
  status?: AsyncStatus
  pendingText?: string
  doneText?: string
  failedText?: string
  /** How long the done state stays, in milliseconds. */
  resetAfter?: number
  /** The shortest time the working state shows, in milliseconds. */
  minPending?: number
}) {
  const work = useAsyncStatus({ onAction, onFailed, resetAfter, minPending })
  const status = controlledStatus ?? work.status
  const pending = status === "pending"
  const iconOnly = size?.startsWith("icon")

  const states = {
    idle: { icon: null, text: "" },
    pending: { icon: <Spinner aria-hidden />, text: pendingText },
    done: { icon: <CheckIcon aria-hidden />, text: doneText },
    failed: { icon: <RotateCwIcon aria-hidden />, text: failedText },
  }
  const { icon, text } = states[status]

  return (
    <>
      <Button
        data-slot="async-button"
        data-status={status}
        variant={status === "failed" ? "destructive" : variant}
        size={size}
        // Still focusable while it works, so people on a keyboard keep their place.
        disabled={disabled || pending}
        focusableWhenDisabled={pending}
        aria-busy={pending || undefined}
        className={cn("aria-busy:pointer-events-none", className)}
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented) work.run()
        }}
        {...props}
      >
        <SmoothWidth>
          <span
            key={status}
            className={cn(
              "inline-flex items-center gap-[inherit]",
              status !== "idle" &&
                "animate-in duration-200 fade-in-0 slide-in-from-bottom-1 motion-reduce:animate-none"
            )}
          >
            {status === "idle" ? (
              children
            ) : (
              <>
                <span
                  data-icon={iconOnly ? undefined : "inline-start"}
                  className="contents"
                >
                  {icon}
                </span>
                {iconOnly ? null : text}
              </>
            )}
          </span>
        </SmoothWidth>
      </Button>
      <span role="status" className="sr-only">
        {text}
      </span>
    </>
  )
}

export { AsyncButton, type AsyncStatus }
