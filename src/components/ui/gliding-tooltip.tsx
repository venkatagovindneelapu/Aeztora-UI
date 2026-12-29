"use client"

import * as React from "react"
import { Tooltip } from "@base-ui/react/tooltip"
import { cn } from "@/lib/utils"

import { KbdShortcut } from "@/components/ui/kbd"

type Tip = {
  /** What the tooltip shows. */
  content: React.ReactNode
  /** Keys at the end, such as `mod+b`. */
  keys?: string
}

const HandleContext = React.createContext<Tooltip.Handle<Tip> | null>(null)

/** One tooltip shared by everything inside. It moves from trigger to trigger instead of closing and opening again. */
function GlidingTooltip({
  side = "top",
  sideOffset = 10,
  delay = 250,
  className,
  children,
}: {
  side?: "top" | "right" | "bottom" | "left"
  sideOffset?: number
  /** Wait before the first one shows, in milliseconds. The next ones come at once. */
  delay?: number
  /** Classes for the box. */
  className?: string
  children: React.ReactNode
}) {
  const [handle] = React.useState(() => Tooltip.createHandle<Tip>())

  return (
    <Tooltip.Provider delay={delay} closeDelay={80} timeout={400}>
      <HandleContext value={handle}>{children}</HandleContext>
      <Tooltip.Root handle={handle}>
        {({ payload }) => (
          <Tooltip.Portal>
            <Tooltip.Positioner
              side={side}
              sideOffset={sideOffset}
              collisionPadding={8}
              className="isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-instant:transition-none motion-reduce:transition-none"
            >
              <Tooltip.Popup
                data-slot="gliding-tooltip-content"
                className={cn(
                  "relative h-(--popup-height,auto) w-(--popup-width,auto) max-w-72 origin-(--transform-origin) rounded-lg bg-popover text-sm text-popover-foreground shadow-floating ring-1 ring-foreground/12",
                  "transition-[width,height,opacity,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-instant:transition-none data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:opacity-0 motion-safe:data-ending-style:scale-95 motion-safe:data-starting-style:scale-95 motion-reduce:transition-opacity",
                  className
                )}
              >
                <Tooltip.Arrow className="size-2.5 rotate-45 border-foreground/15 bg-popover transition-[left,top] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-instant:transition-none data-[side=bottom]:-top-[5.5px] data-[side=bottom]:border-t data-[side=bottom]:border-l data-[side=left]:-right-[5.5px] data-[side=left]:border-t data-[side=left]:border-r data-[side=right]:-left-[5.5px] data-[side=right]:border-b data-[side=right]:border-l data-[side=top]:-bottom-[5.5px] data-[side=top]:border-r data-[side=top]:border-b motion-reduce:transition-none" />
                <Tooltip.Viewport
                  className={cn(
                    "relative size-full overflow-clip px-(--tip-inset) py-1.5 [--tip-inset:--spacing(2.5)]",
                    // While one tip replaces another, both keep the final width and pass each other.
                    "**:data-current:w-[calc(var(--popup-width)-2*var(--tip-inset))] **:data-previous:w-[calc(var(--popup-width)-2*var(--tip-inset))]",
                    "**:data-current:transition-[translate,opacity] **:data-current:duration-300 **:data-current:ease-[cubic-bezier(0.22,1,0.36,1)] **:data-previous:transition-[translate,opacity] **:data-previous:duration-200 motion-reduce:**:data-current:transition-none motion-reduce:**:data-previous:transition-none",
                    "[&_[data-current][data-starting-style]]:opacity-0 [&_[data-previous][data-ending-style]]:opacity-0",
                    "data-[activation-direction~=left]:[&_[data-current][data-starting-style]]:-translate-x-8 data-[activation-direction~=left]:[&_[data-previous][data-ending-style]]:translate-x-8",
                    "data-[activation-direction~=right]:[&_[data-current][data-starting-style]]:translate-x-8 data-[activation-direction~=right]:[&_[data-previous][data-ending-style]]:-translate-x-8",
                    "data-[activation-direction~=up]:[&_[data-current][data-starting-style]]:-translate-y-4 data-[activation-direction~=up]:[&_[data-previous][data-ending-style]]:translate-y-4",
                    "data-[activation-direction~=down]:[&_[data-current][data-starting-style]]:translate-y-4 data-[activation-direction~=down]:[&_[data-previous][data-ending-style]]:-translate-y-4"
                  )}
                >
                  <div className="flex w-max max-w-68 items-center gap-2">
                    <div className="min-w-0">{payload?.content}</div>
                    {payload?.keys ? <KbdShortcut keys={payload.keys} /> : null}
                  </div>
                </Tooltip.Viewport>
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        )}
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}

/** Something with a tip. Pass your button through `render`. A tip that is plain text also names it for screen readers. */
function GlidingTooltipTrigger({
  tip,
  keys,
  ...props
}: Omit<Tooltip.Trigger.Props<Tip>, "handle" | "payload"> & {
  /** What the tooltip shows for this one. */
  tip: React.ReactNode
  /** Keys at the end of the tip, such as `mod+b`. */
  keys?: string
}) {
  const handle = React.useContext(HandleContext)
  if (!handle) throw new Error("GlidingTooltipTrigger must be used within <GlidingTooltip />")

  return (
    <Tooltip.Trigger
      handle={handle}
      payload={{ content: tip, keys }}
      data-slot="gliding-tooltip-trigger"
      aria-label={typeof tip === "string" ? tip : undefined}
      {...props}
    />
  )
}

export { GlidingTooltip, GlidingTooltipTrigger }
