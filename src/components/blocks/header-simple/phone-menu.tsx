"use client"

import * as React from "react"
import { MenuIcon, PhoneIcon, TicketIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { pages } from "./data"
import { Logo } from "./logo"
import type { HeaderProps } from "./site-header"

/** Fills the screen. Its top bar copies the header, so the cross appears exactly where the menu button was. */
export function PhoneMenu({ page, onPageChange }: HeaderProps) {
  const [open, setOpen] = React.useState(false)

  // Turning a tablet can bring the full header back. The menu should not stay behind it.
  React.useEffect(() => {
    const wide = window.matchMedia("(min-width: 48rem)")
    const close = () => wide.matches && setOpen(false)
    wide.addEventListener("change", close)
    return () => wide.removeEventListener("change", close)
  }, [])

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open menu"
            className="-mr-1.5 md:hidden"
          />
        }
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent
        side="top"
        showCloseButton={false}
        className="gap-0 overflow-y-auto border-0 bg-background data-[side=top]:h-dvh motion-safe:data-[side=top]:data-ending-style:translate-y-0 motion-safe:data-[side=top]:data-starting-style:translate-y-0"
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b px-4 sm:px-6">
          <SheetTitle className="text-base">
            <Logo />
          </SheetTitle>
          <SheetClose
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close menu"
                className="-mr-1.5"
              />
            }
          >
            <XIcon />
          </SheetClose>
        </div>

        <nav aria-label="Main" className="px-4 pt-2 sm:px-6">
          <ul className="divide-y">
            {pages.map((item) => (
              <li key={item.id}>
                <a
                  href="#main"
                  aria-current={item.id === page ? "page" : undefined}
                  onClick={() => {
                    onPageChange(item.id)
                    setOpen(false)
                  }}
                  className="-mx-2 flex items-baseline justify-between gap-4 rounded-lg px-2 py-4 outline-none active:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="flex items-center gap-2.5 text-2xl font-medium tracking-tight">
                    {item.label}
                    {item.id === page ? (
                      <span
                        aria-hidden
                        className="size-1.5 rounded-full bg-foreground"
                      />
                    ) : null}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {item.note}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto grid gap-2 px-4 pt-8 pb-6 sm:px-6">
          <Button size="lg">
            <TicketIcon data-icon="inline-start" />
            Book tickets
          </Button>
          <Button size="lg" variant="outline">
            Sign in
          </Button>
          <p className="mt-4 flex items-center justify-between gap-4 text-muted-foreground">
            11 Tannery Lane
            <a
              href="tel:+441632960114"
              className="flex items-center gap-1.5 rounded-sm font-medium text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <PhoneIcon className="size-3.5" aria-hidden />
              01632 960 114
            </a>
          </p>
        </div>
      </SheetContent>
    </Sheet>
  )
}
