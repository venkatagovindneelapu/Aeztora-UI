import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { ArrowRightIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const announcementVariants = cva(
  // The corner is half the height of one line, so it is a pill on one line and a soft box on two.
  "group/announcement inline-flex w-fit max-w-full items-center rounded-xs p-1 text-left text-sm/5 transition-[background-color,box-shadow,translate] duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [a,button]:active:translate-y-px",
  {
    variants: {
      /** A white pill, a white sheet on a tray, or solid ink. */
      variant: {
        default: "gap-2 bg-card text-card-foreground shadow-control ring-1 ring-foreground/12 [a,button]:hover:bg-muted [a,button]:hover:ring-foreground/20",
        tray: "gap-1.5 bg-muted ring-1 ring-foreground/8 [a,button]:hover:ring-foreground/20",
        ink: "gap-2 bg-primary text-primary-foreground shadow-raised [a,button]:hover:bg-primary/88",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** One line of news above a headline. Render it as a link and the whole pill can be clicked. */
function Announcement({ variant = "default", className, render, ...props }: useRender.ComponentProps<"div"> & VariantProps<typeof announcementVariants>) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">({ className: cn(announcementVariants({ variant }), className) }, props),
    render,
    state: { slot: "announcement", variant },
  })
}

/** The small word at the start, such as "New" or a version number. */
function AnnouncementTag({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="announcement-tag"
      className={cn(
        "inline-flex min-h-6.5 shrink-0 items-center gap-1.5 self-stretch rounded-xs px-2.5 text-xs font-medium whitespace-nowrap tabular-nums [&_svg]:size-3 [&_svg]:shrink-0",
        "group-data-[variant=default]/announcement:bg-primary group-data-[variant=default]/announcement:text-primary-foreground",
        "group-data-[variant=tray]/announcement:pr-1 group-data-[variant=tray]/announcement:text-foreground",
        "group-data-[variant=ink]/announcement:bg-primary-foreground group-data-[variant=ink]/announcement:text-primary",
        className
      )}
      {...props}
    />
  )
}

/** The news itself, with an AnnouncementArrow at the end when it is a link. */
function AnnouncementText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="announcement-text"
      className={cn(
        "flex min-h-6.5 min-w-0 flex-1 items-center gap-1.5 py-0.5 pr-2 group-has-data-[slot=announcement-tag]/announcement:pl-0 not-group-has-data-[slot=announcement-tag]/announcement:pl-2.5",
        "group-data-[variant=tray]/announcement:rounded-xs group-data-[variant=tray]/announcement:bg-card group-data-[variant=tray]/announcement:pl-2.5! group-data-[variant=tray]/announcement:text-card-foreground group-data-[variant=tray]/announcement:shadow-control group-data-[variant=tray]/announcement:ring-1 group-data-[variant=tray]/announcement:ring-foreground/10",
        className
      )}
      {...props}
    />
  )
}

/** The arrow. It steps forward when you point at the announcement. */
function AnnouncementArrow({ className, ...props }: React.ComponentProps<typeof ArrowRightIcon>) {
  return (
    <ArrowRightIcon
      aria-hidden
      data-slot="announcement-arrow"
      className={cn(
        "ml-auto size-3.5 shrink-0 opacity-60 transition-[translate,opacity] duration-200 ease-out group-hover/announcement:translate-x-0.5 group-hover/announcement:opacity-100 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

export { Announcement, AnnouncementArrow, AnnouncementTag, AnnouncementText, announcementVariants }
