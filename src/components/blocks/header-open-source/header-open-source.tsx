"use client"

import * as React from "react"
import { MenuIcon, StarIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { cn } from "@/lib/utils"

import { CommitBars } from "./commit-bars"
import { links, project, stars } from "./data"
import { InstallLine } from "./install-line"
import { useLetterKeys } from "./use-letter-keys"

const ring = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

export function HeaderOpenSource({ current }: { /** The path of the open page. */ current?: string }) {
  const [starred, setStarred] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const pressed = useLetterKeys(links)

  const star = (
    <Button
      variant="outline"
      aria-pressed={starred}
      aria-label={starred ? "Take your star back" : "Give a star"}
      onClick={() => setStarred(!starred)}
      className="font-mono"
    >
      <StarIcon aria-hidden data-icon="inline-start" className={cn("transition-[fill,color] duration-200", starred && "fill-warning text-warning")} />
      <NumberTicker value={stars + (starred ? 1 : 0)} />
    </Button>
  )

  return (
    <header className="w-full border-b bg-background font-mono text-sm text-foreground">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#home" className={`flex items-baseline gap-3 ${ring}`}>
          <span className="text-xl font-semibold tracking-tight">
            {project.name}
            <span aria-hidden className="ml-1 inline-block h-[0.95em] w-[0.5em] translate-y-[0.15em] bg-brand" />
          </span>
        </a>
        <a href="#changes" className={`text-muted-foreground hover:text-foreground max-sm:hidden ${ring}`}>
          {project.version}
          <span className="max-lg:hidden">, {project.released}</span>
        </a>

        <nav aria-label="Main" className="ml-auto max-md:hidden">
          <ul className="flex">
            {links.map((link) => (
              <li key={link.path}>
                <a
                  href={`#${link.path}`}
                  aria-current={link.path === current ? "page" : undefined}
                  aria-keyshortcuts={link.key}
                  className={`group/link flex h-9 items-center gap-2 px-3 text-muted-foreground transition-colors hover:text-foreground aria-[current]:text-foreground ${ring}`}
                >
                  <kbd
                    className={cn(
                      "grid size-5 place-items-center border text-xs leading-none text-foreground shadow-control transition duration-150 group-hover/link:border-foreground group-aria-[current]/link:border-brand group-aria-[current]/link:bg-brand group-aria-[current]/link:text-brand-foreground motion-reduce:transition-none",
                      pressed === link.key && "translate-y-0.5 border-foreground bg-foreground text-background shadow-none"
                    )}
                  >
                    {link.key}
                  </kbd>
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 max-md:ml-auto">
          {star}
          <Button size="icon" variant="ghost" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="md:hidden">
            {open ? <XIcon /> : <MenuIcon />}
          </Button>
        </div>
      </div>

      <div className="border-t">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <InstallLine />
          <div className="max-lg:hidden">
            <CommitBars />
          </div>
        </div>
      </div>

      {open ? (
        <nav aria-label="Main" className="border-t px-4 pb-5 sm:px-6 md:hidden">
          <ul>
            {links.map((link) => (
              <li key={link.path} className="border-b">
                <a
                  href={`#${link.path}`}
                  aria-current={link.path === current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex h-13 items-center justify-between text-base aria-[current]:text-brand ${ring}`}
                >
                  {link.name}
                  <span aria-hidden className="text-muted-foreground">
                    /{link.path}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <CommitBars />
          </div>
        </nav>
      ) : null}
    </header>
  )
}
