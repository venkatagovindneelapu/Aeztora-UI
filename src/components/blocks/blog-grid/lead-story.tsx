import { ArrowUpRightIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facePhoto } from "@/lib/sample-photos"

import { Cover } from "./covers"
import { shortDate, type Post } from "./data"

/** The newest story, always on black, with its drawing at full size. */
export function LeadStory({ post }: { post: Post }) {
  return (
    <article className="dark group relative flex h-full flex-col overflow-hidden rounded-xl bg-background text-foreground shadow-floating ring-1 ring-foreground/10">
      <div className="h-64 border-b [--cover:var(--background)] [--note:13px] sm:h-88 sm:[--note:8.5px]">
        <Cover name={post.cover} />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-8">
        <p className="flex justify-between gap-4 font-mono text-[0.6875rem] tracking-[0.1em] text-muted-foreground uppercase">
          <span>
            <span className="text-foreground">{post.topic}</span>, newest
          </span>
          {post.minutes} min
        </p>
        <h2 className="mt-4 max-w-xl text-3xl leading-[1.05] font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
          <a
            href="#"
            className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-ring/60 focus-visible:after:ring-inset"
          >
            {post.title}
          </a>
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-pretty text-muted-foreground">
          {post.summary}
        </p>
        <div className="mt-auto flex items-center gap-3 pt-7 text-sm">
          <Avatar>
            <AvatarImage src={facePhoto(post.author)} alt="" />
            <AvatarFallback>{post.initials}</AvatarFallback>
          </Avatar>
          <p>
            <span className="font-medium">{post.author}</span>
            <time dateTime={post.date} className="ml-2 text-muted-foreground">
              {shortDate(post.date)}
            </time>
          </p>
          <span className="ml-auto flex size-9 items-center justify-center rounded-lg border bg-card shadow-control transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground motion-reduce:transition-none">
            <ArrowUpRightIcon aria-hidden className="size-4" />
          </span>
        </div>
      </div>
    </article>
  )
}
