"use client"

import * as React from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

const RowsContext = React.createContext(160)

/**
 * Photos in full rows, like a printed album. Every photo keeps its shape: it asks for a width that fits its ratio
 * and all photos in a row grow by the same share, so their heights stay equal. No script measures anything.
 */
function PhotoRows({
  height = 160,
  gap = 4,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"ul"> & {
  /** The height rows aim for in px. They end up a little higher, so the row is full. */
  height?: number
  /** Space between photos in px. */
  gap?: number
}) {
  return (
    <RowsContext.Provider value={height}>
      <ul
        data-slot="photo-rows"
        className={cn("flex w-full flex-wrap", className)}
        style={{ gap, ...style }}
        {...props}
      >
        {children}
        {/* Takes the rest of the last row, so a lone photo does not become huge. When there is no room for it, the row is full. */}
        <li aria-hidden className="h-0 grow-[40]" style={{ flexBasis: height * 0.7, marginTop: -gap }} />
      </ul>
    </RowsContext.Provider>
  )
}

/** One photo. With onClick it becomes a button, with a caption it answers the pointer and the focus. */
function PhotoRowsItem({
  src,
  alt,
  ratio = 4 / 3,
  caption,
  detail,
  onClick,
  className,
}: {
  src: string
  /** Says what is in the picture. */
  alt: string
  /** Width divided by height of the file, for example 3 / 2. */
  ratio?: number
  /** A short line over the bottom of the photo, on hover and focus. */
  caption?: React.ReactNode
  /** A quiet word at the end of the caption, such as a time. */
  detail?: React.ReactNode
  onClick?: () => void
  className?: string
}) {
  const height = React.useContext(RowsContext)
  const calm = useReducedMotion()
  const Box = onClick ? "button" : "div"

  return (
    <motion.li
      data-slot="photo-rows-item"
      layout={!calm}
      layoutDependency={height}
      transition={{ type: "spring", stiffness: 340, damping: 36 }}
      className={cn("min-w-0", className)}
      style={{ flexGrow: ratio, flexBasis: ratio * height, aspectRatio: ratio }}
    >
      <Box
        {...(onClick ? { type: "button" as const, onClick } : {})}
        className="group/item relative block size-full overflow-hidden rounded-md bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 ease-out group-hover/item:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/item:scale-100"
        />
        {caption ? (
          <span className="dark absolute inset-x-0 bottom-0 flex translate-y-full items-baseline gap-2 bg-background px-2 py-1 text-left text-xs text-foreground transition-transform duration-200 ease-out group-hover/item:translate-y-0 group-focus-visible/item:translate-y-0 motion-reduce:transition-none">
            <span className="min-w-0 truncate font-medium">{caption}</span>
            {detail ? <span className="ml-auto shrink-0 text-muted-foreground tabular-nums">{detail}</span> : null}
          </span>
        ) : null}
      </Box>
    </motion.li>
  )
}

export { PhotoRows, PhotoRowsItem }
