"use client"

import { TicketIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { pages, type PageId } from "./data"
import { Logo } from "./logo"
import { PhoneMenu } from "./phone-menu"

export type HeaderProps = {
  page: PageId
  onPageChange: (page: PageId) => void
}

const ring = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

/** Three columns of equal weight, so the links stay in the middle whatever sits on the sides. */
export function SiteHeader({ page, onPageChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <a
        href="#main"
        className={cn(
          "absolute top-3 left-4 z-10 -translate-y-20 rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground focus:translate-y-0",
          ring
        )}
      >
        Skip to content
      </a>
      <div className="mx-auto grid h-14 max-w-6xl grid-cols-[1fr_auto] items-center px-4 sm:px-6 md:grid-cols-[1fr_auto_1fr] lg:px-8">
        <a
          href="#main"
          aria-label="The Orrery, home"
          onClick={() => onPageChange("on")}
          className={cn("justify-self-start rounded-md", ring)}
        >
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden h-full md:block">
          <ul className="flex h-full">
            {pages.map((item) => (
              <li key={item.id}>
                <a
                  href="#main"
                  aria-current={item.id === page ? "page" : undefined}
                  onClick={() => onPageChange(item.id)}
                  className="group relative flex h-full items-center px-1 text-sm font-medium text-muted-foreground outline-none hover:text-foreground aria-[current=page]:text-foreground"
                >
                  <span className="rounded-md px-2 py-1 transition-colors group-focus-visible:ring-3 group-focus-visible:ring-ring/50">
                    {item.label}
                  </span>
                  {/* Sits on the hairline of the header and takes its place. */}
                  <span
                    aria-hidden
                    className="absolute inset-x-3 -bottom-px h-0.5 scale-x-0 bg-foreground transition-transform duration-200 group-aria-[current=page]:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <Button variant="ghost" className="hidden md:inline-flex">
            Sign in
          </Button>
          <Button>
            <TicketIcon data-icon="inline-start" className="max-sm:hidden" />
            Book tickets
          </Button>
          <PhoneMenu page={page} onPageChange={onPageChange} />
        </div>
      </div>
    </header>
  )
}
