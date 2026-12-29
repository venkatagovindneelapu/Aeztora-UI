"use client"

import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import type { Face } from "./data"

/** A face in grey until you know it. Then it takes its colour and its name. */
export function FaceTile({ face, index, known, wrong, hinted, onPick }: { face: Face; index: number; known: boolean; wrong: boolean; hinted: boolean; onPick: () => void }) {
  return (
    <button
      type="button"
      onClick={onPick}
      aria-label={known ? `${face.name}. ${face.job}` : `Face ${index + 1}, name not found yet`}
      className="group relative aspect-square overflow-hidden lg:aspect-auto lg:min-h-[12.5vw] bg-muted text-left outline-none focus-visible:z-2 focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset"
    >
      {/* Sample photos. Put your own in their place. */}
      <img src={facePhoto(face.name)} alt="" loading="lazy" className={cn("absolute inset-0 size-full object-cover transition-[filter,scale] duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none", !known && "grayscale", !known && !hinted && "brightness-80 group-hover:brightness-110")} />
      <span aria-hidden className={cn("pointer-events-none absolute inset-0 border-4 transition-opacity duration-200", wrong ? "border-destructive opacity-100" : hinted ? "border-brand opacity-100" : "opacity-0", !wrong && !hinted && "border-transparent")} />
      <span className={cn("absolute inset-x-0 bottom-0 bg-background px-2 py-1.5 transition-transform duration-300 ease-out motion-reduce:transition-none sm:px-3 sm:py-2", known ? "translate-y-0" : "translate-y-full")}>
        <span className="block truncate text-xs font-semibold sm:text-sm">{face.name.split(" ")[0]}</span>
        <span className="hidden truncate text-xs text-muted-foreground sm:block">{face.job}</span>
      </span>
    </button>
  )
}
