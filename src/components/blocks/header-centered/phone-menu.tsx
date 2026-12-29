"use client"

import * as React from "react"
import { MenuIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { leftLinks, rightLinks, type PageName } from "./data"
import { Logo } from "./logo"

/** Every link at reading size, numbered like a contents page. */
export function PhoneMenu({
  page,
  onPage,
}: {
  page: PageName
  onPage: (page: PageName) => void
}) {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)")
    const close = () => wide.matches && setOpen(false)
    wide.addEventListener("change", close)
    return () => wide.removeEventListener("change", close)
  }, [])

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" aria-label="Open menu" className="-ml-1.5 lg:hidden" />
        }
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent side="left" showCloseButton={false} className="w-[min(22rem,100%)] gap-0 bg-background">
        <div className="flex h-16 shrink-0 items-center justify-between border-b pr-3 pl-5">
          <SheetTitle render={<div />}>
            <Logo />
          </SheetTitle>
          <SheetClose render={<Button variant="ghost" size="icon" aria-label="Close menu" />}>
            <XIcon />
          </SheetClose>
        </div>
        <SheetDescription className="sr-only">Pages of the magazine</SheetDescription>
        <nav aria-label="Magazine" className="min-h-0 flex-1 overflow-y-auto px-5">
          <ol className="divide-y">
            {[...leftLinks, ...rightLinks].map((name, index) => (
              <li key={name}>
                <a
                  href="#"
                  aria-current={name === page ? "page" : undefined}
                  onClick={() => {
                    onPage(name)
                    setOpen(false)
                  }}
                  className="group flex items-baseline gap-4 py-4 text-2xl font-medium tracking-tight text-muted-foreground outline-none focus-visible:underline aria-[current=page]:text-foreground"
                >
                  <span className="w-5 font-mono text-xs tracking-normal tabular-nums">
                    0{index + 1}
                  </span>
                  {name}
                  <span
                    aria-hidden
                    className="ml-auto size-1.5 self-center rounded-full bg-foreground opacity-0 group-aria-[current=page]:opacity-100"
                  />
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="grid shrink-0 grid-cols-2 gap-2 border-t p-4">
          <Button size="lg" variant="outline">
            Sign in
          </Button>
          <Button size="lg">Subscribe</Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
