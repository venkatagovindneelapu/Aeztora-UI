"use client"

import * as React from "react"
import { AnimatePresence, MotionConfig, motion } from "motion/react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

type ConsentPurpose = {
  /** Short unique name, such as "statistics". */
  value: string
  /** What people read: "Count visits". */
  name: string
  /** One sentence in plain words about what happens. */
  text: string
  /** The site can not work without it, so there is no switch. */
  required?: boolean
}

type ConsentChoice = Record<string, boolean>

const PREFIX = "consent:"

/** What someone chose before, or null. Read it in an effect or an event, not while rendering. */
function readConsent(remember: string): ConsentChoice | null {
  try {
    return JSON.parse(localStorage.getItem(PREFIX + remember) ?? "null")
  } catch {
    return null
  }
}

/**
 * Asks before cookies are used. Saying no is as easy as saying yes, and nothing is switched on beforehand.
 * It does not take the focus and does not block the page.
 */
function ConsentBar({
  title,
  description,
  purposes,
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  onDecide,
  value,
  remember,
  layout = "bar",
  acceptText = "Allow all",
  refuseText = "Only what is needed",
  chooseText = "Choose",
  saveText = "Save my choice",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: string
  /** One or two sentences. Links are fine. */
  description?: React.ReactNode
  purposes: ConsentPurpose[]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Called with yes or no for each purpose. */
  onDecide?: (choice: ConsentChoice) => void
  /** An earlier choice, shown when someone opens the bar again. */
  value?: ConsentChoice | null
  /** A name to keep the choice in the browser. With it, the bar only shows while there is no choice. */
  remember?: string
  /** `bar` goes across the bottom. `card` sits in the corner. */
  layout?: "bar" | "card"
  acceptText?: string
  refuseText?: string
  chooseText?: string
  saveText?: string
  /** More lines under the purposes, such as a link to the full text. */
  children?: React.ReactNode
}) {
  const id = React.useId()
  const [inner, setInner] = React.useState(defaultOpen && !remember)
  const open = openProp ?? inner
  const [unfolded, setUnfolded] = React.useState(false)
  const [picked, setPicked] = React.useState<ConsentChoice>(value ?? {})
  const bar = layout === "bar"

  // Only the browser knows what was chosen last time.
  React.useEffect(() => {
    if (!remember || !defaultOpen || readConsent(remember)) return
    const frame = requestAnimationFrame(() => setInner(true))
    return () => cancelAnimationFrame(frame)
  }, [remember, defaultOpen])

  function decide(allow: (purpose: ConsentPurpose) => boolean) {
    const choice = Object.fromEntries(
      purposes.map((purpose) => [purpose.value, purpose.required || allow(purpose)])
    )
    if (remember) {
      try {
        localStorage.setItem(PREFIX + remember, JSON.stringify(choice))
      } catch {
        // A browser that keeps nothing asks again next time.
      }
    }
    setPicked(choice)
    setInner(false)
    setUnfolded(false)
    onOpenChange?.(false)
    onDecide?.(choice)
  }

  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", duration: 0.42, bounce: 0 }}>
      <AnimatePresence>
        {open ? (
          <motion.div
            data-slot="consent-bar"
            data-layout={layout}
            initial={{ opacity: 0, y: "60%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "60%" }}
            className={cn(
              "fixed z-40 bg-popover text-sm text-popover-foreground shadow-overlay",
              bar
                ? "inset-x-0 bottom-0 border-t"
                : "inset-x-3 bottom-3 ring-1 ring-foreground/10 sm:left-auto sm:w-88 sm:max-w-[calc(100%-1.5rem)]",
              className
            )}
          >
            <section aria-labelledby={`${id}-title`} className="@container" {...props}>
              <div className="mx-auto max-w-6xl">
                <div className={cn("grid gap-x-8 gap-y-3 p-4", bar && "@2xl:grid-cols-[1fr_auto] @2xl:items-center @2xl:px-6")}>
                  <div className="grid gap-0.5">
                    <h2 id={`${id}-title`} className="font-heading text-base leading-6 font-medium">
                      {title}
                    </h2>
                    {description ? (
                      <p className="max-w-prose text-pretty text-muted-foreground [&_a]:underline [&_a]:underline-offset-3 [&_a:hover]:text-foreground">
                        {description}
                      </p>
                    ) : null}
                  </div>
                  <div className={cn("gap-2", bar ? "flex flex-wrap @2xl:justify-end" : "grid grid-cols-2")}>
                    <Button
                      variant="ghost"
                      data-slot="consent-bar-choose"
                      aria-expanded={unfolded}
                      aria-controls={`${id}-purposes`}
                      className={cn(!bar && "order-last col-span-2")}
                      onClick={() => setUnfolded(!unfolded)}
                    >
                      {chooseText}
                    </Button>
                    {/* Both answers look the same on purpose. */}
                    <Button variant="outline" onClick={() => decide(() => false)}>
                      {refuseText}
                    </Button>
                    <Button variant="outline" onClick={() => decide(() => true)}>
                      {acceptText}
                    </Button>
                  </div>
                </div>
                <AnimatePresence initial={false}>
                  {unfolded ? (
                    <motion.div
                      id={`${id}-purposes`}
                      data-slot="consent-bar-purposes"
                      className="overflow-hidden"
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                    >
                      <ul
                        className={cn(
                          "grid max-h-[50dvh] overflow-x-hidden overflow-y-auto border-t",
                          bar && "@xl:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]"
                        )}
                      >
                        {purposes.map((purpose) => (
                          <li key={purpose.value} className="-mr-px border-r border-b">
                            <label className={cn("flex h-full items-start gap-3 px-4 py-3.5", !purpose.required && "cursor-pointer transition-colors hover:bg-muted/50", bar && "@2xl:px-6")}>
                              <span className="grid flex-1 gap-0.5">
                                <span className="font-medium">{purpose.name}</span>
                                <span className="text-pretty text-muted-foreground">{purpose.text}</span>
                              </span>
                              {purpose.required ? (
                                <span className="shrink-0 text-xs leading-5 text-muted-foreground">Always on</span>
                              ) : (
                                <Switch
                                  aria-label={purpose.name}
                                  checked={picked[purpose.value] ?? false}
                                  onCheckedChange={(on) => setPicked({ ...picked, [purpose.value]: on })}
                                  className="mt-0.5"
                                />
                              )}
                            </label>
                          </li>
                        ))}
                      </ul>
                      <div className={cn("flex flex-wrap items-center justify-between gap-3 px-4 py-3", bar && "@2xl:px-6")}>
                        <div className="text-muted-foreground [&_a]:underline [&_a]:underline-offset-3">{children}</div>
                        <Button className="ml-auto" onClick={() => decide((purpose) => picked[purpose.value] ?? false)}>
                          {saveText}
                        </Button>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </section>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  )
}

export { ConsentBar, readConsent, type ConsentChoice, type ConsentPurpose }
