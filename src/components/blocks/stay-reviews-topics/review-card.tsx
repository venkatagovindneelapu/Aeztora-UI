import { StarIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import type { Review, Topic } from "./data"

const initials = (name: string) => name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()

export function ReviewCard({ review, topic }: { review: Review; topic: Topic | null }) {
  return (
    <article className="grid gap-x-8 gap-y-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
      <header className="flex items-start gap-3 sm:flex-col">
        <Avatar size="lg">
          <AvatarImage src={facePhoto(review.name)} alt="" />
          <AvatarFallback>{initials(review.name)}</AvatarFallback>
        </Avatar>
        <div className="text-sm">
          <h3 className="font-medium">{review.name}</h3>
          <p className="text-muted-foreground">{review.from}</p>
        </div>
      </header>
      <div>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <span role="img" aria-label={`${review.stars} out of 5 stars`} className="flex gap-0.5 text-foreground">
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon key={star} aria-hidden className={cn("size-3.5", star <= review.stars ? "fill-current" : "opacity-30")} />
            ))}
          </span>
          {review.when}, {review.stay}
        </p>
        <p className="mt-3 text-lg leading-relaxed text-pretty">
          {review.text.map((piece, i) =>
            piece.topic ? (
              <mark
                key={i}
                className={cn(
                  "rounded-sm box-decoration-clone text-inherit transition-[color,background-color,box-shadow] duration-300 motion-reduce:transition-none",
                  piece.topic === topic ? "bg-brand/14 shadow-[0_0_0_0.16em] shadow-brand/14 dark:bg-brand/30 dark:shadow-brand/30" : cn("bg-transparent", topic && "text-muted-foreground")
                )}
              >
                {piece.words}
              </mark>
            ) : (
              <span key={i} className={cn("transition-colors duration-300", topic && "text-muted-foreground")}>
                {piece.words}
              </span>
            )
          )}
        </p>
        {review.reply && (
          <div className="mt-4 border-l-2 pl-4 text-sm">
            <p className="font-medium">Ingrid, the host</p>
            <p className="mt-0.5 text-pretty text-muted-foreground">{review.reply}</p>
          </div>
        )}
      </div>
    </article>
  )
}
