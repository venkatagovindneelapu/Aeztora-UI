import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit max-w-full shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground [a]:hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        brand:
          "border-transparent bg-brand/8 text-brand dark:bg-brand/18 dark:text-[color-mix(in_oklab,var(--brand),var(--foreground)_25%)] [a]:hover:bg-brand/15",
        success:
          "border-transparent bg-success/8 text-success dark:bg-success/15 [a]:hover:bg-success/15",
        warning:
          "border-transparent bg-warning/8 text-warning dark:bg-warning/15 [a]:hover:bg-warning/15",
        destructive:
          "border-transparent bg-destructive/8 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/18 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/15",
        outline:
          "border-border text-foreground [a]:hover:bg-muted",
        ghost:
          "border-transparent hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "border-transparent text-primary underline-offset-4 hover:underline",
      },
      dot: {
        none: "",
        current: "before:bg-current",
        muted: "before:bg-muted-foreground/60",
        brand: "before:bg-brand",
        success: "before:bg-success",
        warning: "before:bg-warning",
        destructive: "before:bg-destructive",
      },
    },
    compoundVariants: [
      {
        dot: ["current", "muted", "brand", "success", "warning", "destructive"],
        className:
          "gap-1.5 pl-1.5 before:size-1.5 before:shrink-0 before:rounded-full before:content-['']",
      },
    ],
    defaultVariants: {
      variant: "default",
      dot: "none",
    },
  }
)

type BadgeDot = "muted" | "brand" | "success" | "warning" | "destructive"

function Badge({
  className,
  variant = "default",
  dot = false,
  render,
  ...props
}: useRender.ComponentProps<"span"> &
  Omit<VariantProps<typeof badgeVariants>, "dot"> & {
    /** A small status dot before the text. `true` uses the text colour, or name a colour. */
    dot?: boolean | BadgeDot
  }) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(
          badgeVariants({
            variant,
            dot: dot === true ? "current" : dot || "none",
          }),
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
