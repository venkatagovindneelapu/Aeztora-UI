"use client"

import * as React from "react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/** Opens between the lines when there is time for it, and closes again without a jump. */
export function Unfold({ open, fresh, children, className }: { open: boolean; fresh?: boolean; children: React.ReactNode; className?: string }) {
  const calm = useReducedMotion()
  return (
    <div
      inert={!open}
      aria-hidden={!open}
      className={cn("grid", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0", !calm && "transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.3,.8,.3,1)]")}
    >
      <div className="relative min-h-0 overflow-hidden">
        {/* What came in with the last step has a small line beside it. */}
        <span aria-hidden className={cn("absolute inset-y-1 left-0 w-0.5 bg-brand transition-opacity duration-500 motion-reduce:transition-none", !(open && fresh) && "opacity-0")} />
        <div className={cn("pl-3", className)}>{children}</div>
      </div>
    </div>
  )
}
