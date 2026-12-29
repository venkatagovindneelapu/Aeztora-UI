"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { XIcon } from "lucide-react"

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      // Also inside another one. Without it a press outside would not close the inner one.
      forceRender
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/20 transition-opacity duration-200 dark:bg-black/50 data-ending-style:opacity-0 data-starting-style:opacity-0",
        className
      )}
      {...props}
    />
  )
}

const sheetSizes = {
  default:
    "data-[side=left]:w-3/4 data-[side=right]:w-3/4 data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
  lg: "data-[side=left]:w-[calc(100%-3rem)] data-[side=right]:w-[calc(100%-3rem)] data-[side=left]:sm:max-w-lg data-[side=right]:sm:max-w-lg",
  xl: "data-[side=left]:w-[calc(100%-3rem)] data-[side=right]:w-[calc(100%-3rem)] data-[side=left]:sm:max-w-2xl data-[side=right]:sm:max-w-2xl",
}

function SheetContent({
  className,
  children,
  side = "right",
  size = "default",
  variant = "default",
  showCloseButton = true,
  ...props
}: SheetPrimitive.Popup.Props & {
  /** Edge of the screen the sheet slides in from. */
  side?: "top" | "right" | "bottom" | "left"
  /** Widest a left or right sheet gets: 384, 512 or 672 pixels. */
  size?: keyof typeof sheetSizes
  /** Floating keeps a small gap to the screen edges and rounds every corner. */
  variant?: "default" | "floating"
  /** Shows the cross in the top right corner. */
  showCloseButton?: boolean
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        data-variant={variant}
        className={cn(
          "group/sheet-content fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-overlay outline-none data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto",
          // Motion. People who ask for less of it only get the fade.
          "transition duration-200 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:data-[side=bottom]:data-ending-style:translate-y-[2.5rem] motion-safe:data-[side=bottom]:data-starting-style:translate-y-[2.5rem] motion-safe:data-[side=left]:data-ending-style:translate-x-[-2.5rem] motion-safe:data-[side=left]:data-starting-style:translate-x-[-2.5rem] motion-safe:data-[side=right]:data-ending-style:translate-x-[2.5rem] motion-safe:data-[side=right]:data-starting-style:translate-x-[2.5rem] motion-safe:data-[side=top]:data-ending-style:translate-y-[-2.5rem] motion-safe:data-[side=top]:data-starting-style:translate-y-[-2.5rem]",
          variant === "floating"
            ? "m-2 overflow-hidden rounded-xl border data-[side=left]:h-auto data-[side=right]:h-auto"
            : "data-[side=bottom]:border-t data-[side=left]:border-r data-[side=right]:border-l data-[side=top]:border-b",
          sheetSizes[size],
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            render={
              <Button
                variant="ghost"
                className="absolute top-3 right-3 text-muted-foreground"
                size="icon-sm"
              />
            }
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-1 p-4", className)}
      {...props}
    />
  )
}

/** Optional. Scrolls long content while the header and footer stay in place. */
function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-body"
      className={cn(
        "-my-4 min-h-0 flex-1 overflow-y-auto overscroll-contain border-t p-4 outline-none last:mb-0 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
        className
      )}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn(
        "mt-auto flex flex-col gap-2 p-4 [[data-slot=sheet-body]+&]:border-t [[data-slot=sheet-body]+&]:bg-muted/50 [[data-slot=sheet-body]+&]:py-3",
        className
      )}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "font-heading text-base leading-5 font-medium text-foreground group-has-[>[data-slot=sheet-close]]/sheet-content:pr-8",
        className
      )}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm text-pretty text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetBody,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
