"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"
import { cn } from "@/lib/utils"

function Avatar({
  className,
  size = "default",
  shape = "circle",
  ...props
}: AvatarPrimitive.Root.Props & {
  /** 20, 24, 32, 40 or 56 pixels. */
  size?: "xs" | "sm" | "default" | "lg" | "xl"
  /** Circle for people, square for teams, apps and companies. */
  shape?: "circle" | "square"
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      data-shape={shape}
      className={cn(
        "group/avatar relative flex size-8 shrink-0 rounded-full select-none after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 data-[size=xl]:size-14 data-[size=xs]:size-5 dark:after:mix-blend-lighten",
        "data-[shape=square]:rounded-lg data-[shape=square]:data-[size=sm]:rounded-sm data-[shape=square]:data-[size=xl]:rounded-xl data-[shape=square]:data-[size=xs]:rounded-xs",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "aspect-square size-full rounded-[inherit] object-cover",
        className
      )}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-[inherit] bg-muted text-xs font-medium text-muted-foreground group-data-[size=lg]/avatar:text-sm group-data-[size=sm]/avatar:text-[0.625rem] group-data-[size=xl]/avatar:text-lg group-data-[size=xs]/avatar:text-[0.5rem] in-data-[slot=avatar-group]:tracking-tighter group-data-[size=default]/avatar:in-data-[slot=avatar-group]:text-[0.625rem] [&>svg]:size-1/2",
        className
      )}
      {...props}
    />
  )
}

/* Each status has its own shape as well as its own colour. */
const avatarStatus = {
  online: "bg-success",
  away: "overflow-hidden bg-warning before:absolute before:-top-[15%] before:-left-[15%] before:size-[75%] before:rounded-full before:bg-(--avatar-surface,var(--background))",
  busy: "bg-destructive before:h-[max(2px,20%)] before:w-3/5 before:rounded-full before:bg-(--avatar-surface,var(--background))",
  offline:
    "bg-muted-foreground before:size-1/2 before:rounded-full before:bg-(--avatar-surface,var(--background))",
}

function AvatarBadge({
  className,
  status,
  ...props
}: React.ComponentProps<"span"> & {
  /** Draws a presence dot and names it for screen readers. Leave it out to put your own icon in the badge. */
  status?: "online" | "away" | "busy" | "offline"
}) {
  return (
    <span
      data-slot="avatar-badge"
      data-status={status}
      role={status ? "img" : undefined}
      aria-label={status}
      className={cn(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-[color:var(--avatar-surface,var(--background))] select-none in-data-[slot=card]:[--avatar-surface:var(--card)] in-data-[slot=tray-sheet]:[--avatar-surface:var(--card)] group-data-[shape=square]/avatar:-right-0.5 group-data-[shape=square]/avatar:-bottom-0.5",
        "group-data-[size=xs]/avatar:size-1.5 group-data-[size=xs]/avatar:[&>svg]:hidden",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
        "group-data-[size=xl]/avatar:right-0.5 group-data-[size=xl]/avatar:bottom-0.5 group-data-[size=xl]/avatar:size-3.5 group-data-[size=xl]/avatar:[&>svg]:size-2.5",
        status && avatarStatus[status],
        className
      )}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-1.5 has-data-[size=lg]:-space-x-2 has-data-[size=sm]:-space-x-1 has-data-[size=xl]:-space-x-3 has-data-[size=xs]:-space-x-1 in-data-[slot=card]:[--avatar-surface:var(--card)] in-data-[slot=tray-sheet]:[--avatar-surface:var(--card)] **:data-[slot=avatar]:ring-2 **:data-[slot=avatar]:ring-[color:var(--avatar-surface,var(--background))]",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-[0.6875rem] font-medium text-muted-foreground tabular-nums ring-2 ring-[color:var(--avatar-surface,var(--background))] group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=lg]/avatar-group:text-sm group-has-data-[size=sm]/avatar-group:size-6 group-has-data-[size=sm]/avatar-group:text-[0.625rem] group-has-data-[size=xl]/avatar-group:size-14 group-has-data-[size=xl]/avatar-group:text-base group-has-data-[size=xs]/avatar-group:size-5 group-has-data-[size=xs]/avatar-group:text-[0.5rem] [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3 group-has-data-[size=xs]/avatar-group:[&>svg]:size-2.5",
        "after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken dark:after:mix-blend-lighten",
        className
      )}
      {...props}
    />
  )
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
}
