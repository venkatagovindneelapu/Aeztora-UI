import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { StarIcon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const ratingLineVariants = cva(
  "group/rating inline-flex max-w-full text-sm outline-none [a]:rounded-md [a]:focus-visible:ring-3 [a]:focus-visible:ring-ring/50",
  {
    variants: {
      layout: {
        line: "flex-wrap items-center gap-x-3 gap-y-2",
        stacked: "flex-col items-center gap-3 text-center",
      },
    },
    defaultVariants: { layout: "line" },
  }
)

/** Stars filled to the exact share. They fill from the left once, when they appear. */
function RatingStars({
  value,
  max = 5,
  stars = 5,
  className,
  ...props
}: React.ComponentProps<"span"> & {
  /** The score. */
  value: number
  /** The best score there is. */
  max?: number
  /** How many stars to draw. */
  stars?: number
}) {
  const share = Math.min(1, Math.max(0, value / max))
  // The room between two stars does not count, or 4.5 would not end in the middle of the last one.
  const whole = Math.floor(share * stars)
  const end = (whole * 1.125 + (share * stars - whole)) / (stars * 1.125 - 0.125)
  const row = Array.from({ length: stars }, (_, i) => <StarIcon key={i} className="size-[1em] shrink-0 fill-current stroke-none" />)

  return (
    <span
      role="img"
      aria-label={`${value} out of ${max}`}
      data-slot="rating-stars"
      className={cn("relative inline-flex text-base text-warning", className)}
      {...props}
    >
      <span className="flex gap-[0.125em] text-foreground/15">{row}</span>
      <span
        className="absolute inset-0 flex gap-[0.125em] transition-[clip-path] delay-200 duration-900 ease-out motion-safe:starting:[clip-path:inset(0_100%_0_0)]"
        style={{ clipPath: `inset(0 ${Math.round((1 - end) * 1000) / 10}% 0 0)` }}
      >
        {row}
      </span>
    </span>
  )
}

/** Faces, stars and a count in one line. Render it as a link to the reviews. */
function RatingLine({
  people = [],
  value,
  max = 5,
  stars = 5,
  layout = "line",
  className,
  render,
  children,
  ...props
}: useRender.ComponentProps<"div"> &
  VariantProps<typeof ratingLineVariants> & {
    /** A few people who gave a score. Three to five are enough. */
    people?: { name: string; src?: string }[]
    /** The average score. */
    value: number
    /** The best score there is. */
    max?: number
    /** How many stars to draw. */
    stars?: number
    /** The words after the stars, such as the number of reviews. */
    children?: React.ReactNode
  }) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(ratingLineVariants({ layout }), className),
        children: (
          <>
            {people.length ? (
              <AvatarGroup className={cn(layout === "stacked" && "-space-x-2")}>
                {people.map((person, i) => (
                  <Avatar
                    key={person.name}
                    size={layout === "stacked" ? "lg" : "default"}
                    className="ring-2 ring-background transition-transform duration-500 ease-out group-hover/rating:-translate-y-0.5 motion-safe:starting:translate-x-3 motion-safe:starting:opacity-0 motion-reduce:transform-none"
                    style={{ transitionDelay: `${i * 45}ms` }}
                  >
                    <AvatarImage src={person.src} alt={person.name} />
                    <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                ))}
              </AvatarGroup>
            ) : null}
            <span className={cn("flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5", layout === "stacked" && "justify-center")}>
              <RatingStars value={value} max={max} stars={stars} />
              <span className="font-medium tabular-nums">{value}</span>
              {children ? (
                <span className="text-muted-foreground underline-offset-4 group-[a]/rating:group-hover/rating:text-foreground group-[a]/rating:group-hover/rating:underline">
                  {children}
                </span>
              ) : null}
            </span>
          </>
        ),
      },
      props
    ),
    render,
    state: { slot: "rating-line" },
  })
}

export { RatingLine, RatingStars, ratingLineVariants }
