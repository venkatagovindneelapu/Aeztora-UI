"use client"

import { cn } from "@/lib/utils"

/** The name as wide as the page, standing in the water. `level` goes from 0 to 1. */
export function Waterline({ level }: { level: number }) {
  return (
    <div className="@container relative mt-14">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-x-6 gap-y-1 px-4 text-xs text-muted-foreground sm:px-6 lg:px-8">
        <span>© 2027 Tidestead</span>
        <span>Tides are samples. Never use them to sail.</span>
      </div>
      <div aria-hidden className="relative mt-4 h-[17cqw] overflow-hidden select-none">
        <span className="absolute inset-x-0 top-0 text-center font-heading text-[21.5cqw] leading-[0.86] font-semibold tracking-[-0.05em]">Tidestead</span>
        <div
          className={cn("absolute inset-x-0 top-0 h-full transition-transform duration-500 ease-out motion-reduce:transition-none")}
          style={{ transform: `translateY(${(92 - level * 74).toFixed(1)}%)` }}
        >
          <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className="absolute inset-x-0 bottom-full h-[1.4cqw] w-full fill-brand/85">
            <path d="M0 12C50 12 50 2 100 2s50 10 100 10 50-10 100-10 50 10 100 10 50-10 100-10 50 10 100 10 50-10 100-10 50 10 100 10 50-10 100-10 50 10 100 10 50-10 100-10 50 10 100 10V24.5H0Z" />
          </svg>
          <div className="h-full bg-brand/85" />
        </div>
      </div>
    </div>
  )
}
