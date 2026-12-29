"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { pages, type PageId } from "./data"
import { SamplePage } from "./sample-page"
import { SiteHeader } from "./site-header"

export function HeaderSimple({ sample }: {
  /** Set to "none" to leave out the sample page and keep only the header. */
  sample?: "none"
}) {
  const [page, setPage] = React.useState<PageId>("on")
  const current = pages.find((item) => item.id === page) ?? pages[0]

  return (
    <div className={cn("w-full bg-background text-foreground", sample !== "none" && "min-h-svh")}>
      <SiteHeader page={page} onPageChange={setPage} />
      {/* Only here so the links have somewhere to go. Put your own page in its place. */}
      {sample === "none" ? null : <SamplePage page={current} />}
    </div>
  )
}
