"use client"

import * as React from "react"
import { Accordion } from "@base-ui/react/accordion"
import { CheckIcon, MinusIcon, PlusIcon } from "lucide-react"
import { cn } from "@/lib/utils"

/** The list. One explanation is open at a time, or several with `multiple`. */
function PlanFeatures({
  heading,
  className,
  children,
  ...props
}: Accordion.Root.Props & {
  /** A line above the list, such as "Everything in Solo, plus". */
  heading?: React.ReactNode
}) {
  return (
    <Accordion.Root
      data-slot="plan-features"
      className={cn("flex w-full min-w-0 flex-col text-sm", className)}
      {...props}
    >
      {heading ? (
        <p data-slot="plan-features-heading" className="border-b pb-2 text-xs font-medium text-muted-foreground">
          {heading}
        </p>
      ) : null}
      {children}
    </Accordion.Root>
  )
}

/** The mark in front of a row. It becomes the top of the line beside the explanation. */
function Mark({ included, open }: { included: boolean; open?: boolean }) {
  const Icon = included ? CheckIcon : MinusIcon
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-5 shrink-0 items-center justify-center rounded-md transition-colors duration-200",
        included ? "bg-foreground/8 text-foreground" : "text-muted-foreground",
        open && "group-data-panel-open/feature:bg-primary group-data-panel-open/feature:text-primary-foreground"
      )}
    >
      <Icon className="size-3" strokeWidth={2.75} />
    </span>
  )
}

/** One thing in the plan. With an `explanation` the row can be opened. */
function PlanFeature({
  explanation,
  amount,
  included = true,
  value,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "value"> & {
  /** What the feature means, in plain words. Without it the row does not open. */
  explanation?: React.ReactNode
  /** How much of it, at the right end, such as "250 GB". */
  amount?: React.ReactNode
  /** Set to false for something the plan does not have. */
  included?: boolean
  /** A name for the row, when you open it from outside. */
  value?: string
}) {
  const row = "flex min-h-10 w-full items-center gap-2.5 py-2 text-left"
  const words = (
    <>
      <span className={cn("min-w-0 flex-1 text-pretty", included ? "font-medium" : "text-muted-foreground")}>
        {included ? null : <span className="sr-only">Not included: </span>}
        {children}
      </span>
      {amount !== undefined ? <span className="shrink-0 text-muted-foreground tabular-nums">{amount}</span> : null}
    </>
  )

  if (!explanation) {
    return (
      <div data-slot="plan-feature" className={cn("border-b", row, className)} {...props}>
        <Mark included={included} />
        {words}
        <span className="size-4 shrink-0" />
      </div>
    )
  }

  return (
    <Accordion.Item value={value} data-slot="plan-feature" className={cn("group/item border-b", className)} {...props}>
      <Accordion.Header className="flex">
        <Accordion.Trigger
          data-slot="plan-feature-trigger"
          className={cn(
            row,
            "group/feature rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          )}
        >
          <Mark included={included} open />
          {words}
          <PlusIcon
            aria-hidden
            className="size-4 shrink-0 text-muted-foreground transition-[rotate,color] duration-200 group-hover/feature:text-foreground group-data-panel-open/feature:rotate-45 group-data-panel-open/feature:text-foreground motion-reduce:transition-none"
          />
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Panel
        data-slot="plan-feature-explanation"
        className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-250 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      >
        <div className="flex gap-2.5">
          {/* The line grows down from the mark while the row opens. */}
          <span aria-hidden className="-mt-2 mb-3 flex w-5 shrink-0 justify-center">
            <span className="w-px origin-top bg-foreground/25 transition-transform duration-300 group-data-open/item:scale-y-100 motion-reduce:transition-none [[data-starting-style]_&]:scale-y-0" />
          </span>
          <div className="min-w-0 flex-1 pr-6 pb-3.5 leading-relaxed text-pretty text-muted-foreground [&_b]:font-medium [&_b]:text-foreground">
            {explanation}
          </div>
        </div>
      </Accordion.Panel>
    </Accordion.Item>
  )
}

export { PlanFeature, PlanFeatures }
