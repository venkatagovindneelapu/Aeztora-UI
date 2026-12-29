"use client"

import * as React from "react"
import { AnimatePresence, motion, useAnimate } from "motion/react"
import { CheckIcon, ChevronRightIcon, CircleXIcon, RotateCwIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CopyButton } from "@/components/ui/copy-button"

/** An error with a way out: try again, or copy the details for someone who can help. */
function ErrorNotice({
  title,
  description,
  details,
  onRetry,
  retryText = "Try again",
  successText = "It worked this time",
  size = "default",
  defaultOpen = false,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  /** What went wrong, in plain words. */
  title: string
  /** What to do about it, and what is safe. */
  description?: React.ReactNode
  /** For support: names and values, such as the code and the time. */
  details?: Record<string, string>
  /** Tries again. Return a promise. If it is rejected, the notice says how often it was tried. */
  onRetry?: () => void | Promise<void>
  retryText?: string
  /** Shown after a try that went well. */
  successText?: string
  size?: "sm" | "default"
  /** Start with the details open. */
  defaultOpen?: boolean
  /** More buttons next to "Try again". */
  children?: React.ReactNode
}) {
  const calm = useReducedMotion()
  const [scope, move] = useAnimate<HTMLDivElement>()
  const [tries, setTries] = React.useState(0)
  const [state, setState] = React.useState<"failed" | "trying" | "worked">("failed")
  const rows = Object.entries(details ?? {})
  const small = size === "sm"
  const worked = state === "worked"

  async function retry() {
    setState("trying")
    try {
      await onRetry?.()
      setState("worked")
    } catch {
      setState("failed")
      setTries((now) => now + 1)
      if (!calm) move(scope.current, { x: [0, -5, 4, -2, 0] }, { duration: 0.3 })
    }
  }

  return (
    <div
      ref={scope}
      role="group"
      aria-label={title}
      data-slot="error-notice"
      data-state={state}
      className={cn("w-full max-w-md rounded-xl border bg-card text-sm text-card-foreground shadow-raised", className)}
      {...props}
    >
      <Collapsible defaultOpen={defaultOpen}>
        <div className={cn("flex gap-3", small ? "p-2.5" : "p-4")}>
          <span className="grid h-5 shrink-0 place-items-center *:[grid-area:1/1] [&>svg]:size-4">
            {worked ? <CheckIcon className="text-success" /> : <CircleXIcon className="text-destructive" />}
          </span>
          <div className="min-w-0 flex-1">
            <div role={worked ? "status" : "alert"}>
              <p className="font-medium">{worked ? successText : title}</p>
              {worked ? null : tries ? (
                <p className="text-pretty text-muted-foreground">
                  {tries === 1 ? "Still no luck after another try." : `Still no luck after ${tries} more tries.`} Copy the details and send them to us.
                </p>
              ) : description ? (
                <p className="text-pretty text-muted-foreground">{description}</p>
              ) : null}
            </div>
            <AnimatePresence initial={false}>
              {worked ? null : (
                <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.1 }} className={cn("flex flex-wrap items-center gap-1.5", small ? "mt-2" : "mt-3")}>
                  {onRetry ? (
                    <Button data-slot="error-notice-retry" variant={small ? "outline" : "default"} size={small ? "sm" : "default"} disabled={state === "trying"} focusableWhenDisabled onClick={retry}>
                      <RotateCwIcon data-icon="inline-start" className={cn(state === "trying" && "animate-spin motion-reduce:animate-none")} />
                      {state === "trying" ? "Trying" : retryText}
                    </Button>
                  ) : null}
                  {children}
                  {rows.length ? (
                    <CollapsibleTrigger render={<Button variant="ghost" size={small ? "sm" : "default"} className="group/details -ml-0.5" />}>
                      <ChevronRightIcon
                        data-icon="inline-start"
                        className="transition-transform duration-200 group-aria-expanded/details:rotate-90 motion-reduce:transition-none"
                      />
                      Details
                    </CollapsibleTrigger>
                  ) : null}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        {rows.length && !worked ? (
          <CollapsibleContent>
            <div className="border-t bg-muted/50 p-1.5">
              <div className="relative rounded-lg border bg-background">
                <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 p-3 pr-12 font-mono text-xs leading-5">
                  {rows.map(([name, value]) => (
                    <React.Fragment key={name}>
                      <dt className="text-muted-foreground">{name}</dt>
                      <dd className="break-words">{value}</dd>
                    </React.Fragment>
                  ))}
                </dl>
                <CopyButton
                  className="absolute top-1 right-1"
                  aria-label="Copy the details"
                  value={() => [title, ...rows.map(([name, value]) => `${name}: ${value}`), ...(tries ? [`Tries: ${tries + 1}`] : [])].join("\n")}
                />
              </div>
            </div>
          </CollapsibleContent>
        ) : null}
      </Collapsible>
    </div>
  )
}

export { ErrorNotice }
