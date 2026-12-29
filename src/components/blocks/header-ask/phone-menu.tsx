"use client"

import { MenuIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { links } from "./data"

export function PhoneMenu({ current }: { current: string }) {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="ghost" size="icon-lg" className="md:hidden" aria-label="Open the menu" />}>
        <MenuIcon />
      </SheetTrigger>
      <SheetContent side="top" className="gap-0 p-4">
        <SheetTitle>Menu</SheetTitle>
        <nav aria-label="Main" className="mt-3 flex flex-col">
          {links.map((link) => (
            <SheetClose
              key={link.path}
              nativeButton={false}
              render={<a href={`#${link.path}`} aria-current={link.path === current ? "page" : undefined} />}
              className="border-b py-3 font-heading text-2xl font-medium tracking-tight text-muted-foreground outline-none focus-visible:text-foreground aria-[current=page]:text-foreground"
            >
              {link.name}
            </SheetClose>
          ))}
        </nav>
        <Button size="lg" className="mt-4 h-11" nativeButton={false} render={<a href="#chat" />}>
          Open the app
        </Button>
      </SheetContent>
    </Sheet>
  )
}
