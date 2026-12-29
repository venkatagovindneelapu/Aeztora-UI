"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Spotlight } from "@/components/ui/spotlight"
import { heights, type Look } from "./data"

/** One box of the grid, dressed in the look that is being edited. */
export function Cell({ title, text, open, look, onOpen, className, children }: { title: string; text: string; open: boolean; look: Look; onOpen: () => void; className?: string; children: React.ReactNode }) {
  return (
    <article
      onPointerEnter={(event) => event.pointerType === "mouse" && onOpen()}
      onFocus={onOpen}
      style={{ borderRadius: look.corner, borderWidth: look.line, boxShadow: heights.find((item) => item.id === look.height)!.shadow, textAlign: look.align }}
      className={cn("relative flex min-h-44 min-w-0 flex-col overflow-hidden border-foreground/15 bg-card p-4 transition-[border-radius,box-shadow] duration-300 sm:p-5 lg:min-h-0", look.align === "center" && "items-center", className)}
    >
      {look.light && <Spotlight tone={look.accent} strength={0.2} size={380} />}
      <h3 style={{ fontWeight: look.weight, fontSize: look.size }} className="relative font-heading leading-tight tracking-tight">
        {title}
      </h3>
      {/* On wide screens only the open cell has room for its text. */}
      <p className={cn("relative mt-1.5 max-w-xs text-sm leading-5 text-pretty text-muted-foreground duration-500 motion-safe:animate-in motion-safe:fade-in", !open && "lg:hidden")}>{text}</p>
      <div className="relative mt-auto w-full pt-4">{children}</div>
    </article>
  )
}
