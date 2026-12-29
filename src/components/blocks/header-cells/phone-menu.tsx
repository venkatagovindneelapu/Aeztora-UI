"use client"

import { FitText } from "@/components/ui/fit-text"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

import { slabs, studio } from "./data"

const cell =
  "flex h-16 items-center px-5 text-base font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset"

/** A whole screen of links. Each word fills its own slab. */
export function PhoneMenu({ current }: { current: string }) {
  return (
    <Sheet>
      <SheetTrigger className={cn(cell, "border-l bg-brand text-brand-foreground md:hidden")}>Menu</SheetTrigger>
      <SheetContent
        side="top"
        showCloseButton={false}
        className="gap-0 bg-background text-foreground data-[side=top]:h-svh"
      >
        <div className="flex h-16 shrink-0 items-stretch justify-between border-b">
          <SheetTitle className="flex items-center px-4 text-2xl leading-none font-semibold tracking-tight uppercase">
            {studio}
          </SheetTitle>
          <SheetDescription className="sr-only">All pages of this website</SheetDescription>
          <SheetClose className={cn(cell, "border-l")}>Close</SheetClose>
        </div>
        <nav aria-label="All pages" className="flex min-h-0 flex-1 flex-col">
          {slabs.map((slab) => {
            const open = slab.path === current
            return (
              <SheetClose
                key={slab.path}
                nativeButton={false}
                render={<a href={`#${slab.path}`} aria-current={open ? "page" : undefined} />}
                className={cn(
                  "min-h-0 flex-1 border-b px-4 py-4 outline-none last:border-b-0 focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset active:bg-foreground active:text-background",
                  open && "bg-brand text-brand-foreground"
                )}
              >
                <FitText className="h-full">{slab.word}</FitText>
              </SheetClose>
            )
          })}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
