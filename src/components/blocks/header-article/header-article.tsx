"use client"

import * as React from "react"
import { BookmarkIcon, MenuIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { ChapterLine } from "./chapter-line"
import { blog, links } from "./data"
import { SamplePage } from "./sample-page"
import { useArticle } from "./use-article"

const ring = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
/** Two sides of one bar. The side you cannot see lies flat behind the edge. */
const side = "absolute inset-0 flex items-center gap-4 bg-background transition-[transform,translate,opacity] duration-400 ease-[cubic-bezier(0.3,0.7,0.2,1)] backface-hidden motion-reduce:transition-opacity motion-reduce:duration-150"

function SiteLinks({ className, current }: { className?: string; current?: string }) {
  return links.map((link) => (
    <a
      key={link.path}
      href={`#${link.path}`}
      aria-current={link.path === current ? "page" : undefined}
      className={cn("text-muted-foreground transition-colors hover:text-foreground aria-[current]:font-medium aria-[current]:text-foreground", ring, className)}
    >
      {link.name}
    </a>
  ))
}

export function HeaderArticle({ current = "essays", sample }: { /** The path of the open page. */ current?: string; /** Set to "none" to leave out the sample article. */ sample?: "none" }) {
  const { title, chapters, past, read, minutes } = useArticle()
  const [saved, setSaved] = React.useState(false)
  const calm = useReducedMotion()

  const menu = (
    <Popover>
      <PopoverTrigger render={<Button size="icon-lg" variant="ghost" aria-label="Open menu" className={cn("-mr-2", !past && "md:hidden")} />}>
        <MenuIcon />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-60 gap-0 p-1">
        <nav aria-label="Main">
          {links.map((link) => (
            <PopoverClose key={link.path} nativeButton={false} render={<a href={`#${link.path}`} />} className={cn("block px-3 py-2.5 text-base font-medium hover:bg-muted", ring)}>
              {link.name}
            </PopoverClose>
          ))}
        </nav>
      </PopoverContent>
    </Popover>
  )

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-background text-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative h-16 overflow-hidden perspective-[600px]">
            <div inert={past} className={cn(side, "origin-top", past && "-translate-y-1/2 rotate-x-90 opacity-0 motion-reduce:translate-none motion-reduce:rotate-none")}>
              <a href="#home" className={cn("font-heading text-2xl font-semibold tracking-tight", ring)}>
                {blog}
              </a>
              <nav aria-label="Main" className="ml-auto flex gap-7 max-md:hidden">
                <SiteLinks current={current} className="py-2" />
              </nav>
              <Button size="lg" nativeButton={false} render={<a href="#letter" />} className="px-3.5 max-md:ml-auto md:ml-3">
                Get the letter
              </Button>
              {past ? null : menu}
            </div>

            <div inert={!past} className={cn(side, "origin-bottom", !past && "translate-y-1/2 -rotate-x-90 opacity-0 motion-reduce:translate-none motion-reduce:rotate-none")}>
              <a href="#home" aria-label={`${blog}, start page`} className={cn("grid size-9 shrink-0 place-items-center bg-foreground font-heading text-sm font-semibold text-background", ring)}>
                SH
              </a>
              <button
                type="button"
                aria-label="Back to the top of the article"
                onClick={() => window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" })}
                className={cn("min-w-0 flex-1 truncate text-left font-medium underline-offset-4 hover:underline", ring)}
              >
                {title}
              </button>
              <p className="shrink-0 text-sm text-muted-foreground tabular-nums">
                {minutes > 0 ? `${minutes} min left` : "The end"}
              </p>
              <div className="flex shrink-0 items-center">
                <Button size="icon-lg" variant="ghost" aria-pressed={saved} aria-label="Save for later" onClick={() => setSaved(!saved)}>
                  <BookmarkIcon className={cn("transition-[fill] duration-150", saved && "fill-current")} />
                </Button>
                <CopyButton size="icon-lg" value={() => window.location.href} aria-label="Copy the link" className="max-sm:hidden" />
                {past ? menu : null}
              </div>
            </div>
          </div>
        </div>
        {past ? <ChapterLine chapters={chapters} read={read} calm={calm} /> : null}
      </header>
      {sample === "none" ? null : <SamplePage />}
    </>
  )
}
