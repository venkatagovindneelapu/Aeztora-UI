"use client"

import { cn } from "@/lib/utils"
import { samplePhoto } from "@/lib/sample-photos"
import { crop, type Format, type Photo, type Point } from "./data"

/** One format with its crop. Press or point at it to see on the photo what is cut away. */
export function CropFrame({ format, photo, point, active, onActive, className }: { format: Format; photo: Photo; point: Point; active: boolean; onActive: () => void; className?: string }) {
  const cut = crop(format.ratio, point)
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={`${format.name}, ${format.size}. Show the cut on the photo`}
      onClick={onActive}
      onPointerEnter={(event) => event.pointerType === "mouse" && onActive()}
      onFocus={onActive}
      className={cn("relative block overflow-hidden bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      style={{ aspectRatio: format.ratio }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={samplePhoto(photo.name)}
        alt=""
        className="absolute top-0 left-0 max-w-none transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{ width: `${100 / cut.width}%`, height: `${100 / cut.height}%`, transform: `translate(${-cut.left * 100}%, ${-cut.top * 100}%)` }}
      />
      <span className={cn("absolute bottom-0 left-0 flex items-baseline gap-2 px-2 py-1 text-xs font-medium transition-colors", active ? "bg-brand text-brand-foreground" : "bg-background text-foreground")}>
        {format.name}
        <span className={cn("font-mono text-[0.6875rem] font-normal max-lg:hidden", active ? "" : "text-muted-foreground", format.ratio < 0.7 && "hidden")}>{format.size}</span>
      </span>
    </button>
  )
}
