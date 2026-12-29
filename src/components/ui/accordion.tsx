import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { ChevronDownIcon } from "lucide-react"

const accordionVariants = cva("group/accordion flex w-full flex-col", {
  variants: {
    variant: {
      default: "",
      outline: "rounded-xl bg-card shadow-raised ring-1 ring-foreground/10",
      tray: "gap-1 rounded-xl bg-muted p-1 ring-1 ring-foreground/5",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

function Accordion({
  className,
  variant = "default",
  ...props
}: AccordionPrimitive.Root.Props & {
  /** `outline` is one raised sheet. `tray` rests closed rows on a tray and lifts the open one. */
  variant?: VariantProps<typeof accordionVariants>["variant"]
}) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      data-variant={variant}
      className={cn(accordionVariants({ variant }), className)}
      {...props}
    />
  )
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "not-last:border-b group-data-[variant=outline]/accordion:px-4",
        "group-data-[variant=tray]/accordion:rounded-lg group-data-[variant=tray]/accordion:border-0 group-data-[variant=tray]/accordion:px-3 group-data-[variant=tray]/accordion:transition-[background-color,box-shadow] group-data-[variant=tray]/accordion:duration-200",
        "group-data-[variant=tray]/accordion:data-open:bg-card group-data-[variant=tray]/accordion:data-open:shadow-raised group-data-[variant=tray]/accordion:data-open:ring-1 group-data-[variant=tray]/accordion:data-open:ring-foreground/10",
        className
      )}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger relative -mx-px flex flex-1 items-start justify-between gap-3 rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ml-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground [&>svg]:mt-0.5 [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
          "group-data-[variant=outline]/accordion:-mx-2 group-data-[variant=outline]/accordion:px-[7px] group-data-[variant=outline]/accordion:py-3 group-data-[variant=tray]/accordion:-mx-3 group-data-[variant=tray]/accordion:px-[11px] group-data-[variant=tray]/accordion:hover:no-underline group-data-[variant=tray]/accordion:hover:not-aria-expanded:bg-foreground/4",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon
          data-slot="accordion-trigger-icon"
          className="pointer-events-none size-4 transition-transform duration-200 group-aria-expanded/accordion-trigger:rotate-180 motion-reduce:transition-none"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="overflow-hidden text-sm data-open:animate-accordion-down data-closed:animate-accordion-up motion-reduce:animate-none"
      {...props}
    >
      <div
        className={cn(
          "h-(--accordion-panel-height) pt-0 pb-2.5 group-data-[variant=outline]/accordion:pb-4 group-data-[variant=tray]/accordion:pb-3 data-ending-style:h-0 data-starting-style:h-0 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
