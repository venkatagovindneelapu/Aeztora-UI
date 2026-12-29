import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"

const attachmentVariants = cva(
  "group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded-xl border bg-card text-card-foreground shadow-control transition-colors has-[>a,>button]:hover:bg-muted/50 has-[>[data-slot=attachment-trigger]:focus-visible]:border-ring has-[>[data-slot=attachment-trigger]:focus-visible]:ring-3 has-[>[data-slot=attachment-trigger]:focus-visible]:ring-ring/50 data-[state=error]:border-destructive/40 data-[state=idle]:border-dashed data-[state=idle]:border-input data-[state=idle]:bg-transparent data-[state=idle]:shadow-none",
  {
    variants: {
      size: {
        default:
          "gap-2.5 p-2 text-sm has-data-[slot=attachment-actions]:pr-2 has-data-[slot=attachment-content]:px-3 has-data-[slot=attachment-media]:pl-2",
        sm: "gap-2 p-1.5 text-xs has-data-[slot=attachment-actions]:pr-1.5 has-data-[slot=attachment-content]:px-2.5 has-data-[slot=attachment-media]:pl-1.5",
        xs: "gap-1.5 rounded-lg p-1 text-xs has-data-[slot=attachment-actions]:pr-1 has-data-[slot=attachment-content]:px-2 has-data-[slot=attachment-media]:pl-1",
      },
      orientation: {
        horizontal: "min-w-40 items-center",
        vertical:
          "w-24 flex-col px-2! has-data-[slot=attachment-content]:w-32 data-[size=sm]:px-1.5! data-[size=xs]:px-1!",
      },
    },
  }
)

function Attachment({
  className,
  state = "done",
  size = "default",
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof attachmentVariants> & {
    state?: "idle" | "uploading" | "processing" | "error" | "done"
  }) {
  return (
    <div
      data-slot="attachment"
      data-state={state}
      data-size={size}
      data-orientation={orientation}
      className={cn(attachmentVariants({ size, orientation }), className)}
      {...props}
    />
  )
}

const attachmentMediaVariants = cva(
  "relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-muted text-muted-foreground group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:w-8 group-data-[size=xs]/attachment:w-7 group-data-[state=error]/attachment:bg-destructive/10 group-data-[state=error]/attachment:text-destructive group-data-[orientation=vertical]/attachment:*:data-[slot=spinner]:size-6! [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-6 group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        icon: "",
        image:
          "opacity-60 group-data-[state=done]/attachment:opacity-100 group-data-[state=idle]/attachment:opacity-100 *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "icon",
    },
  }
)

function AttachmentMedia({
  className,
  variant = "icon",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof attachmentMediaVariants>) {
  return (
    <div
      data-slot="attachment-media"
      data-variant={variant}
      className={cn(attachmentMediaVariants({ variant }), className)}
      {...props}
    />
  )
}

function AttachmentContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-content"
      className={cn(
        "max-w-full min-w-0 flex-1 group-data-[orientation=vertical]/attachment:w-full group-data-[orientation=vertical]/attachment:px-0.5 group-data-[orientation=vertical]/attachment:pb-0.5",
        className
      )}
      {...props}
    />
  )
}

function AttachmentTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-title"
      className={cn(
        "block max-w-full min-w-0 truncate leading-5 font-medium group-data-[size=sm]/attachment:leading-4 group-data-[size=xs]/attachment:leading-4 group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer",
        className
      )}
      {...props}
    />
  )
}

function AttachmentDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-description"
      className={cn(
        "block max-w-full min-w-0 truncate text-xs text-muted-foreground group-data-[state=error]/attachment:text-destructive",
        className
      )}
      {...props}
    />
  )
}

/** A thin bar with the percentage. Use it in place of the description while a file uploads. */
function AttachmentProgress({
  className,
  value,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** How much is done, from 0 to 100. */
  value: number
}) {
  const percent = Math.round(Math.min(100, Math.max(0, value)))

  return (
    <div
      data-slot="attachment-progress"
      role="progressbar"
      aria-label="Upload"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className={cn(
        "flex h-4 items-center gap-2 text-xs text-muted-foreground",
        className
      )}
      {...props}
    >
      <span className="h-1 min-w-0 flex-1 overflow-hidden rounded-xs bg-foreground/10">
        <span
          className="block h-full rounded-xs bg-foreground transition-[width] duration-200 motion-reduce:transition-none"
          style={{ width: `${percent}%` }}
        />
      </span>
      <span className="w-8 text-right tabular-nums">{percent}%</span>
    </div>
  )
}

function AttachmentActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-actions"
      className={cn(
        "relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:right-3 group-data-[orientation=vertical]/attachment:gap-1 group-data-[orientation=vertical]/attachment:*:data-[slot=attachment-action]:bg-background group-data-[orientation=vertical]/attachment:*:data-[slot=attachment-action]:shadow-control group-data-[orientation=vertical]/attachment:*:data-[slot=attachment-action]:ring-1 group-data-[orientation=vertical]/attachment:*:data-[slot=attachment-action]:ring-foreground/10 group-data-[orientation=vertical]/attachment:*:data-[slot=attachment-action]:hover:bg-muted",
        className
      )}
      {...props}
    />
  )
}

function AttachmentAction({
  className,
  variant,
  size = "icon-xs",
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="attachment-action"
      variant={variant ?? "ghost"}
      size={size}
      className={cn(className)}
      {...props}
    />
  )
}

function AttachmentTrigger({
  className,
  render,
  type,
  ...props
}: useRender.ComponentProps<"button">) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        type: render ? type : (type ?? "button"),
        className: cn(
          "absolute inset-0 z-10 cursor-pointer rounded-[inherit] outline-none",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "attachment-trigger",
    },
  })
}

function AttachmentGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-group"
      className={cn(
        "flex min-w-0 scroll-fade-x snap-x snap-mandatory scroll-px-1 scrollbar-none gap-3 overflow-x-auto overscroll-x-contain py-1 *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start",
        className
      )}
      {...props}
    />
  )
}

export {
  Attachment,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentProgress,
  AttachmentActions,
  AttachmentAction,
  AttachmentTrigger,
}
