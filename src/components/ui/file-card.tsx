"use client"

import * as React from "react"
import { DownloadIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { buttonVariants } from "@/components/ui/button"

/** A document with its pages on the card. The pointer leafs through them from left to right, arrow keys do the same. */
function FileCard({
  name,
  type,
  detail,
  pages,
  pageCount = pages.length,
  page: pageProp,
  defaultPage = 0,
  onPageChange,
  href,
  downloadHref,
  progress,
  aspect = 3 / 4,
  className,
  ...props
}: Omit<React.ComponentProps<"article">, "children"> & {
  /** The file name, with its ending. */
  name: string
  /** Short type on the label, such as `PDF`. Read from the name when left out. */
  type?: string
  /** A quiet line below the name, such as the size and a date. */
  detail?: React.ReactNode
  /** The pages to leaf through. Any elements that fill their box. */
  pages: React.ReactNode[]
  /** How many pages the file really has, when only the first ones are on the card. */
  pageCount?: number
  /** The page on top, counted from 0. Use with `onPageChange`. */
  page?: number
  /** The page on top at the start. It comes back when the pointer leaves. */
  defaultPage?: number
  /** Called when another page is on top. */
  onPageChange?: (page: number) => void
  /** Where the name leads. */
  href?: string
  /** Address of the file for the download button. */
  downloadHref?: string
  /** From 0 to 100 while the file is still on its way. */
  progress?: number
  /** Width of a page divided by its height. */
  aspect?: number
}) {
  const [inner, setInner] = React.useState(defaultPage)
  const page = Math.min(pages.length - 1, Math.max(0, pageProp ?? inner))
  const loading = progress !== undefined && progress < 100
  const label = type ?? name.split(".").at(-1)?.toUpperCase()

  const turn = (next: number) => {
    const to = Math.min(pages.length - 1, Math.max(0, next))
    if (to === page) return
    setInner(to)
    onPageChange?.(to)
  }

  return (
    <article data-slot="file-card" className={cn("group/file w-full max-w-60 text-sm", className)} {...props}>
      <div
        role="group"
        aria-label={`${name}, page ${page + 1} of ${pageCount}`}
        tabIndex={pages.length > 1 ? 0 : undefined}
        onPointerMove={(event) => {
          const box = event.currentTarget.getBoundingClientRect()
          turn(Math.floor(((event.clientX - box.left) / box.width) * pages.length))
        }}
        onPointerLeave={(event) => event.pointerType === "mouse" && turn(defaultPage)}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
          event.preventDefault()
          turn(page + (event.key === "ArrowRight" ? 1 : -1))
        }}
        className="relative touch-pan-y rounded-xl bg-muted px-[14%] pt-6 pb-0 ring-1 ring-foreground/10 outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
      >
        <div className="overflow-hidden px-2 pt-2">
          <div
            className={cn("relative -mb-6 transition-transform duration-300 ease-out group-hover/file:-translate-y-2 group-focus-within/file:-translate-y-2 motion-reduce:transform-none", loading && "opacity-60")}
            style={{ aspectRatio: aspect }}
          >
            {/* Two bare sheets behind, so one page already looks like a pile. */}
            {pageCount > 2 ? <span aria-hidden className="absolute inset-0 rotate-2 bg-card ring-1 ring-foreground/15" /> : null}
            {pageCount > 1 ? <span aria-hidden className="absolute inset-0 -rotate-1 bg-card ring-1 ring-foreground/15" /> : null}
            {pages.map((content, index) => (
              <div
                key={index}
                aria-hidden={index !== page}
                className={cn(
                  "absolute inset-0 origin-bottom-left overflow-hidden bg-card text-card-foreground shadow-raised ring-1 ring-foreground/15 transition duration-200 ease-out *:[img]:size-full *:[img]:object-cover motion-reduce:transition-none",
                  // Pages before the current one have been turned over to the left.
                  index < page && "-translate-x-6 -rotate-6 opacity-0 motion-reduce:transform-none"
                )}
                style={{ zIndex: pages.length - index }}
              >
                {content}
              </div>
            ))}
          </div>
        </div>
        <span className="absolute bottom-2.5 left-2.5 z-20 rounded-md bg-primary px-1.5 py-0.5 text-xs font-semibold tracking-wide text-primary-foreground">{label}</span>
        <span aria-hidden className="absolute right-2.5 bottom-2.5 z-20 rounded-md bg-background px-1.5 py-0.5 text-xs text-foreground tabular-nums ring-1 ring-foreground/10">
          {loading ? `${Math.round(progress)}%` : `${page + 1} / ${pageCount}`}
        </span>
        {pages.length > 1 && !loading ? (
          <span aria-hidden className="absolute inset-x-2.5 top-2.5 flex gap-1 opacity-0 transition-opacity group-focus-within/file:opacity-100 group-hover/file:opacity-100 pointer-coarse:opacity-100">
            {pages.map((_, index) => (
              <span key={index} className={cn("h-0.5 flex-1 transition-colors", index <= page ? "bg-foreground" : "bg-foreground/20")} />
            ))}
          </span>
        ) : null}
        {loading ? (
          <span role="progressbar" aria-label={`Loading ${name}`} aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} className="absolute inset-x-0 bottom-0 z-20 h-0.5 overflow-hidden bg-foreground/10">
            <span className="block size-full origin-left bg-brand transition-transform duration-300 motion-reduce:transition-none" style={{ transform: `scaleX(${progress / 100})` }} />
          </span>
        ) : null}
      </div>
      <div className="flex items-center gap-2 pt-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-medium" title={name}>
            {href ? <a href={href} className="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/60">{name}</a> : name}
          </h3>
          {detail ? <p className="truncate text-muted-foreground tabular-nums">{detail}</p> : null}
        </div>
        {downloadHref && !loading ? (
          <a href={downloadHref} download aria-label={`Download ${name}`} className={buttonVariants({ variant: "outline", size: "icon" })}>
            <DownloadIcon />
          </a>
        ) : null}
      </div>
    </article>
  )
}

export { FileCard }
