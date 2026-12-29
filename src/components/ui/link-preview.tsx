"use client"

import * as React from "react"
import { ArrowUpRightIcon, XIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

type LinkPreviewLayout = "card" | "compact"

/** Reads the site name out of an address: "https://www.oak.shop/a" gives "oak.shop". */
function siteOf(href: string) {
  return href.replace(/^[a-z]+:\/\//i, "").replace(/^www\./, "").split(/[/?#]/)[0]
}

const pulse = "animate-pulse rounded-sm bg-foreground/10 motion-reduce:animate-none"

/** Holds the place of the card while the page is read. It has the same height, so nothing moves. */
function Waiting({ layout, site }: { layout: LinkPreviewLayout; site: string }) {
  const text = (
    <span className="flex min-w-0 flex-1 flex-col justify-center">
      <span className="flex h-5 items-center gap-2 text-xs text-muted-foreground">
        Reading {site}
      </span>
      <span className="flex h-5 items-center">
        <span className={cn(pulse, "h-3 w-4/5")} />
      </span>
      {layout === "card" ? (
        <>
          <span className="flex h-5 items-center">
            <span className={cn(pulse, "h-2.5 w-full")} />
          </span>
          <span className="flex h-5 items-center">
            <span className={cn(pulse, "h-2.5 w-3/5")} />
          </span>
        </>
      ) : null}
    </span>
  )
  return layout === "card" ? (
    <span className="block">
      <span className={cn(pulse, "block aspect-[1.91] rounded-none")} />
      <span className="flex border-t p-3">{text}</span>
    </span>
  ) : (
    <span className="flex items-stretch">
      <span className={cn(pulse, "size-16 shrink-0 rounded-none")} />
      <span className="flex min-w-0 flex-1 px-3">{text}</span>
    </span>
  )
}

/** A web page as a card inside a message. */
function LinkPreview({
  href,
  title,
  description,
  site = siteOf(href),
  image,
  imageAlt = "",
  note,
  layout = "card",
  loading = false,
  onRemove,
  target = "_blank",
  className,
  ...props
}: Omit<React.ComponentProps<"a">, "title" | "children"> & {
  /** Address of the page. */
  href: string
  /** Title of the page. */
  title?: string
  /** One or two sentences from the page. Cut after two lines. */
  description?: string
  /** Name of the site. Taken from the address when you leave it out. */
  site?: string
  /** Address of the picture. */
  image?: string
  /** What is in the picture. Leave it empty when the title already says it. */
  imageAlt?: string
  /** A short fact at the end of the site line, such as "6 min read" or a price. */
  note?: string
  /** `card` has a wide picture on top, `compact` is one row. */
  layout?: LinkPreviewLayout
  /** Shows the loading state. The height stays the same. */
  loading?: boolean
  /** Shows a button that takes the preview away and leaves the link. */
  onRemove?: () => void
}) {
  const calm = useReducedMotion()
  const card = layout === "card"

  return (
    <div
      data-slot="link-preview"
      data-layout={layout}
      aria-busy={loading || undefined}
      className={cn(
        "group/link relative w-full overflow-hidden rounded-xl bg-card text-card-foreground shadow-raised ring-1 ring-foreground/10 transition-shadow has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-ring/60",
        card ? "max-w-80" : "max-w-96",
        className
      )}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {loading ? (
          <motion.div
            key="waiting"
            role="status"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <Waiting layout={layout} site={site} />
          </motion.div>
        ) : (
          <motion.div
            key="page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            <a
              href={href}
              target={target}
              rel={target === "_blank" ? "noreferrer" : undefined}
              className={cn("outline-none", card ? "block" : "flex items-stretch")}
              {...props}
            >
              {image ? (
                <span
                  className={cn(
                    "block shrink-0 overflow-hidden bg-muted",
                    card ? "aspect-[1.91]" : "size-16"
                  )}
                >
                  <motion.img
                    src={image}
                    alt={imageAlt}
                    initial={calm ? false : { scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
                    className="size-full object-cover"
                  />
                </span>
              ) : null}
              <span
                className={cn(
                  "flex min-w-0 flex-1 flex-col justify-center text-sm leading-5",
                  card ? "border-t p-3" : "px-3",
                  !card && onRemove && "pr-10"
                )}
              >
                <span className="flex items-center gap-1.5 text-xs leading-5 text-muted-foreground">
                  <span className="truncate">{site}</span>
                  <ArrowUpRightIcon
                    aria-hidden
                    className="size-3.5 shrink-0 transition-transform duration-200 motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5"
                  />
                  {note ? (
                    <span className="ml-auto shrink-0 tabular-nums">{note}</span>
                  ) : null}
                </span>
                <span className="truncate font-medium underline-offset-3 group-hover/link:underline">
                  {title}
                </span>
                {card && description ? (
                  <span className="line-clamp-2 min-h-10 text-muted-foreground">
                    {description}
                  </span>
                ) : null}
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove the preview of ${title ?? site}`}
          className={cn(
            "absolute flex size-7 items-center justify-center rounded-md outline-none after:absolute after:-inset-1 focus-visible:ring-3 focus-visible:ring-ring/60",
            card
              ? "top-2 right-2 bg-background text-foreground shadow-control ring-1 ring-foreground/10 transition-opacity hover:bg-muted pointer-fine:opacity-0 pointer-fine:group-focus-within/link:opacity-100 pointer-fine:group-hover/link:opacity-100"
              : "top-1/2 right-2 -translate-y-1/2 text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <XIcon className="size-4" />
        </button>
      ) : null}
    </div>
  )
}

export { LinkPreview, siteOf }
