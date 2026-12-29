"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

import { toggleVariants } from "@/components/ui/toggle"

type ToggleGroupVariant =
  | VariantProps<typeof toggleVariants>["variant"]
  | "tray"

const ToggleGroupContext = React.createContext<{
  size?: VariantProps<typeof toggleVariants>["size"]
  variant?: ToggleGroupVariant
  spacing?: number
  orientation?: "horizontal" | "vertical"
}>({
  size: "default",
  variant: "default",
  spacing: 2,
  orientation: "horizontal",
})

function ToggleGroup({
  className,
  style,
  variant,
  size,
  spacing = variant === "tray" ? 0.5 : 2,
  orientation = "horizontal",
  required = false,
  onValueChange,
  children,
  ...props
}: ToggleGroupPrimitive.Props & {
  /** The look of the items. `tray` sets them in a muted tray and lifts the pressed one. */
  variant?: ToggleGroupVariant
  size?: VariantProps<typeof toggleVariants>["size"]
  /** Space between items on the spacing scale. Use 0 to join them. */
  spacing?: number
  orientation?: "horizontal" | "vertical"
  /** Always keeps one item pressed: pressing the last one again does nothing. */
  required?: boolean
}) {
  const gap = { "--gap": spacing } as React.CSSProperties

  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-orientation={orientation}
      orientation={orientation}
      style={
        typeof style === "function"
          ? (state) => ({ ...gap, ...style(state) })
          : { ...gap, ...style }
      }
      className={cn(
        "group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] rounded-lg data-[size=icon-sm]:rounded-[min(var(--radius-md),10px)] data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-vertical:flex-col data-vertical:items-stretch",
        variant === "tray" && "bg-muted p-[3px] ring-1 ring-foreground/5 ring-inset",
        className
      )}
      onValueChange={(value, details) => {
        if (required && value.length === 0) return details.cancel()
        onValueChange?.(value, details)
      }}
      {...props}
    >
      <ToggleGroupContext.Provider
        value={{ variant, size, spacing, orientation }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext)
  const look = context.variant || variant

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={look}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        "shrink-0 group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-2 focus:z-10 focus-visible:z-10 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pr-1.5 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:pl-1.5 group-data-horizontal/toggle-group:data-[spacing=0]:first:rounded-l-lg group-data-vertical/toggle-group:data-[spacing=0]:first:rounded-t-lg group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-r-lg group-data-vertical/toggle-group:data-[spacing=0]:last:rounded-b-lg group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:border-l-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-l group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t",
        toggleVariants({
          variant: look === "tray" ? "default" : look,
          size: context.size || size,
        }),
        // The tray adds 3px on every side, so items are 6px shorter and the whole group keeps the height of a button.
        look === "tray" &&
          "[--toggle-on:var(--card)] h-6.5 min-w-6.5 rounded-[calc(var(--radius-lg)-3px)] px-2 hover:bg-transparent aria-pressed:bg-(--toggle-on) aria-pressed:shadow-raised aria-pressed:ring-1 aria-pressed:ring-foreground/10 focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[size=icon-lg]:size-7.5 data-[size=icon-lg]:px-0 data-[size=icon-sm]:size-5.5 data-[size=icon-sm]:rounded-xs data-[size=icon-sm]:px-0 data-[size=icon]:px-0 data-[size=lg]:h-7.5 data-[size=lg]:min-w-7.5 data-[size=lg]:px-2.5 data-[size=sm]:h-5.5 data-[size=sm]:min-w-5.5 data-[size=sm]:rounded-xs data-[size=sm]:px-1.5 dark:[--toggle-on:color-mix(in_oklab,var(--foreground)_15%,transparent)]",
        className
      )}
      {...props}
    >
      {children}
    </TogglePrimitive>
  )
}

export { ToggleGroup, ToggleGroupItem }
