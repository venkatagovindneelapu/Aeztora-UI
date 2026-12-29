"use client"

import { StarIcon } from "lucide-react"
import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import type { Trip } from "./data"
import { ReviewForm } from "./review-form"

export function TripRow({ trip, open, onOpenChange, onReview }: { trip: Trip; open: boolean; onOpenChange: (open: boolean) => void; onReview: (review: NonNullable<Trip["review"]>) => void }) {
  const calm = useReducedMotion()
  const { review } = trip
  const show = { initial: { opacity: 0, y: calm ? 0 : 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: calm ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] as const } }

  return (
    <article className="grid gap-x-8 gap-y-5 py-6 sm:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[13rem_17rem_minmax(0,1fr)]">
      <img src={samplePhoto(trip.photo)} alt={trip.alt} className="aspect-16/9 w-full rounded-xl bg-muted object-cover sm:aspect-4/3" />
      <div className="flex flex-col items-start">
        <h3 className="font-heading text-xl font-semibold tracking-tight">{trip.name}</h3>
        <p className="text-sm text-muted-foreground">{trip.area}</p>
        <p className="mt-2 text-sm tabular-nums">{trip.dates}</p>
        <p className="text-sm text-muted-foreground tabular-nums">
          {trip.nights} nights, ${trip.paid.toLocaleString("en-US")} in total
        </p>
        <Button variant="outline" className="mt-4" nativeButton={false} render={<a href="#place" />}>
          Go again
        </Button>
      </div>
      <div className="sm:max-lg:col-span-2">
        {review ? (
          <motion.div key="review" {...show} className="lg:border-l lg:pl-8">
            <p role="img" aria-label={`You gave ${review.stars} out of 5 stars`} className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <StarIcon key={star} aria-hidden className={cn("size-4", star <= review.stars ? "fill-current" : "opacity-30")} />
              ))}
            </p>
            <blockquote className="mt-3 font-heading text-xl leading-snug text-balance">{review.text}</blockquote>
            {review.good.length > 0 && <p className="mt-3 text-sm text-muted-foreground">Good: {review.good.join(", ").toLowerCase()}</p>}
          </motion.div>
        ) : open ? (
          <motion.div key="form" {...show}>
            <ReviewForm trip={trip} onCancel={() => onOpenChange(false)} onReview={onReview} />
          </motion.div>
        ) : (
          <div className="flex h-full flex-col items-start justify-center gap-3 lg:border-l lg:pl-8">
            <p className="text-muted-foreground">{trip.host} would love to know how it was. {trip.open}.</p>
            <Button size="lg" onClick={() => onOpenChange(true)}>
              Write a review
            </Button>
          </div>
        )}
      </div>
    </article>
  )
}
