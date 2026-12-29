"use client"

import * as React from "react"
import { RotateCcwIcon, type LucideIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** One small chat with the number of its trouble large behind it. */
export function CaseFrame({
  code,
  title,
  solved,
  onReset,
  children,
}: {
  code: string
  title: string
  solved: boolean
  onReset: () => void
  children: React.ReactNode
}) {
  return (
    <article className="relative flex min-h-90 flex-col overflow-hidden bg-background p-5 sm:p-6">
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-5 -right-1 font-heading text-[8.5rem] leading-none font-semibold tracking-tighter tabular-nums transition-colors duration-500 select-none",
          solved ? "text-success/15" : "text-foreground/6"
        )}
      >
        {code}
      </span>
      <div className="relative flex h-8 items-center justify-between gap-3">
        <h3 className="font-heading font-semibold">{title}</h3>
        {solved ? (
          <Button variant="ghost" size="icon-sm" aria-label={`Show "${title}" again`} onClick={onReset}>
            <RotateCcwIcon />
          </Button>
        ) : null}
      </div>
      <div className="relative mt-5 flex flex-1 flex-col gap-3">{children}</div>
    </article>
  )
}

/** What the person wrote. */
export function Asked({ children, dim }: { children: React.ReactNode; dim?: boolean }) {
  return <p className={cn("ml-auto w-fit max-w-[85%] bg-muted px-3 py-2 text-sm", dim && "border border-dashed border-foreground/25 bg-transparent")}>{children}</p>
}

/** The message about the trouble: an icon, one sentence and the ways out. */
export function Trouble({ icon: Icon, children, actions }: { icon: LucideIcon; children: React.ReactNode; actions: React.ReactNode }) {
  return (
    <div role="status" className="mt-auto bg-card shadow-raised ring-1 ring-foreground/10">
      <div className="flex gap-3 p-3.5 text-sm">
        <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-warning" />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
      <div className="flex flex-wrap gap-1.5 border-t bg-muted/50 p-2">{actions}</div>
    </div>
  )
}
