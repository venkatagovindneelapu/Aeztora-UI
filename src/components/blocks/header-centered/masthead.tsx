"use client"

import * as React from "react"
import { SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { leftLinks, rightLinks, type PageName } from "./data"
import { Logo } from "./logo"
import { PhoneMenu } from "./phone-menu"
import { SearchRow } from "./search-row"

const ring = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

function Links({
  names,
  page,
  onPage,
}: {
  names: readonly PageName[]
  page: PageName
  onPage: (page: PageName) => void
}) {
  return (
    <ul className="flex h-full">
      {names.map((name) => (
        <li key={name}>
          <a
            href="#"
            aria-current={name === page ? "page" : undefined}
            onClick={() => onPage(name)}
            className="group relative flex h-full items-center px-3.5 text-sm font-medium text-muted-foreground outline-none hover:text-foreground aria-[current=page]:text-foreground"
          >
            <span className="rounded-md px-1 py-0.5 group-focus-visible:ring-3 group-focus-visible:ring-ring/50">
              {name}
            </span>
            {/* Grows from the middle and takes the place of the hairline. */}
            <span
              aria-hidden
              className="absolute inset-x-3.5 -bottom-px h-0.5 scale-x-0 bg-foreground transition-transform duration-200 group-hover:scale-x-50 group-aria-[current=page]:scale-x-100 motion-reduce:transition-none"
            />
          </a>
        </li>
      ))}
    </ul>
  )
}

/** The logo sits in the true middle: both sides are columns of the same width, whatever they hold. */
export function Masthead() {
  const [page, setPage] = React.useState<PageName>("Stories")
  const [searching, setSearching] = React.useState(false)
  const searchButton = React.useRef<HTMLButtonElement>(null)

  const closeSearch = () => {
    setSearching(false)
    searchButton.current?.focus()
  }

  return (
    <header className="sticky top-0 z-40">
      {searching ? (
        <div
          aria-hidden
          onClick={closeSearch}
          className="fixed inset-0 -z-1 animate-in bg-foreground/25 duration-200 fade-in-0 motion-reduce:animate-none"
        />
      ) : null}

      <div className="dark border-b bg-background text-foreground">
        <div className="mx-auto flex h-8 max-w-6xl items-center justify-between gap-4 px-4 font-mono text-[0.6875rem] tracking-[0.14em] uppercase sm:px-6 lg:px-8">
          <p className="max-sm:hidden">
            No. 19 <span className="text-muted-foreground">Winter</span>
          </p>
          <p className="truncate max-sm:mx-auto">
            <span className="text-muted-foreground">Out now.</span> Free post in
            Europe
          </p>
          <a href="#" className={`rounded-sm underline-offset-4 hover:underline max-sm:hidden ${ring}`}>
            Sign in
          </a>
        </div>
      </div>

      <div className="relative border-b bg-background">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:px-8">
          <div className="flex h-full items-center">
            <PhoneMenu page={page} onPage={setPage} />
            <nav aria-label="Magazine" className="-ml-3.5 h-full max-lg:hidden">
              <Links names={leftLinks} page={page} onPage={setPage} />
            </nav>
          </div>

          <a href="#" aria-label="Fathom, home" className={`rounded-md px-2 py-1 ${ring}`}>
            <Logo />
          </a>

          <div className="flex h-full items-center justify-end gap-1">
            <nav aria-label="Shop and about" className="mr-2 h-full max-lg:hidden">
              <Links names={rightLinks} page={page} onPage={setPage} />
            </nav>
            <Button
              ref={searchButton}
              variant="ghost"
              size="icon"
              aria-label="Search stories"
              aria-expanded={searching}
              onClick={() => setSearching(true)}
            >
              <SearchIcon />
            </Button>
            <Button className="max-sm:hidden">Subscribe</Button>
          </div>
        </div>
        {searching ? <SearchRow onClose={closeSearch} /> : null}
      </div>
    </header>
  )
}
