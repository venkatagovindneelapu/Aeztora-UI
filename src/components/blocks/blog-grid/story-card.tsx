import { cn } from "@/lib/utils"

import { Cover } from "./covers"
import { shortDate, type Post } from "./data"

/** One story in the grid. A wide one puts the drawing next to the words. */
export function StoryCard({ post, span }: { post: Post; span: 2 | 4 | 6 }) {
  const wide = span > 2

  return (
    <article
      className={cn(
        "group relative flex flex-col gap-5 border-t border-l px-4 py-6 sm:px-6 sm:py-8 lg:col-span-2",
        span === 4 && "sm:col-span-2 lg:col-span-4",
        span === 6 && "sm:col-span-2 lg:col-span-6",
        wide && "sm:grid sm:grid-cols-2 sm:gap-8"
      )}
    >
      <div
        className={cn(
          "h-52 overflow-hidden rounded-lg bg-muted text-foreground ring-1 ring-foreground/10 transition-colors duration-200 [--cover:var(--muted)] [--note:15px] group-has-focus-visible:outline-3 group-has-focus-visible:-outline-offset-3 group-has-focus-visible:outline-ring group-hover:bg-accent group-hover:[--cover:var(--accent)] motion-reduce:transition-none",
          wide && "sm:h-full sm:min-h-72 sm:[--note:11px]"
        )}
      >
        <Cover name={post.cover} />
      </div>
      <div className="flex flex-1 flex-col">
        <p className="flex justify-between gap-4 font-mono text-[0.6875rem] tracking-[0.1em] text-muted-foreground uppercase">
          <span className="text-foreground">{post.topic}</span>
          {post.minutes} min
        </p>
        <h3
          className={cn(
            "mt-3 font-semibold tracking-tight text-balance",
            wide ? "text-2xl leading-[1.1] sm:text-3xl lg:text-4xl" : "text-xl leading-snug"
          )}
        >
          <a
            href="#"
            className="underline-offset-4 outline-none group-hover:underline group-hover:decoration-1 after:absolute after:inset-0"
          >
            {post.title}
          </a>
        </h3>
        <p
          className={cn(
            "mt-2 text-sm leading-6 text-pretty text-muted-foreground",
            wide && "sm:mt-3 sm:text-base sm:leading-7"
          )}
        >
          {post.summary}
        </p>
        <p className="mt-auto flex justify-between gap-4 pt-5 text-sm">
          <span className="font-medium">{post.author}</span>
          <time dateTime={post.date} className="text-muted-foreground tabular-nums">
            {shortDate(post.date)}
          </time>
        </p>
      </div>
    </article>
  )
}
