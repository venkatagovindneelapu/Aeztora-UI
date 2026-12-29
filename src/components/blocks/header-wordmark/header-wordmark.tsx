"use client"

import * as React from "react"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { links } from "./data"
import { SamplePage } from "./sample-page"
import { useShrink } from "./use-shrink"
import { Wordmark } from "./wordmark"

const ring = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

export function HeaderWordmark({ current, sample }: { /** The path of the open page. */ current?: string; /** Set to "none" to leave out the sample page. */ sample?: "none" }) {
  const space = React.useRef<HTMLDivElement>(null)
  const { scale, y, line, words } = useShrink(space)
  const calm = useReducedMotion()

  return (
    <div className="w-full bg-background text-foreground">
      <header>
        <div className="fixed inset-x-0 top-0 z-40 bg-background px-4 sm:px-6 lg:px-8">
          <motion.span aria-hidden style={{ opacity: line }} className="absolute inset-x-0 bottom-0 h-px bg-border" />
          <div className="relative flex h-16 items-center justify-between gap-6">
            <motion.p style={{ opacity: words }} className="whitespace-nowrap text-muted-foreground">
              Candles and soap<span className="max-sm:hidden">, Porto</span>
            </motion.p>
            <nav aria-label="Main" className="ml-auto max-md:hidden">
              <ul className="flex gap-7">
                {links.map((link) => (
                  <li key={link.path}>
                    <a
                      href={`#${link.path}`}
                      aria-current={link.path === current ? "page" : undefined}
                      className={`group/link relative py-2 font-medium ${ring}`}
                    >
                      {link.name}
                      <span
                        aria-hidden
                        className="absolute inset-x-0 bottom-1 h-0.5 origin-left scale-x-0 bg-foreground transition-transform duration-200 ease-out group-hover/link:scale-x-100 group-aria-[current]/link:scale-x-100 motion-reduce:transition-none"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-2">
              <Button size="lg" nativeButton={false} render={<a href="#bag" />} className="px-3.5">
                Bag, 2
              </Button>
              <Sheet>
                <SheetTrigger render={<Button size="lg" variant="outline" className="px-3.5 md:hidden" />}>Menu</SheetTrigger>
                <SheetContent side="top" className="gap-0 pb-4">
                  <SheetHeader>
                    <SheetTitle>
                      <span className="sr-only">Tallow</span>
                      <Wordmark className="w-28" />
                    </SheetTitle>
                  </SheetHeader>
                  <nav aria-label="Main" className="px-4">
                    {links.map((link) => (
                      <SheetClose
                        key={link.path}
                        nativeButton={false}
                        render={<a href={`#${link.path}`} />}
                        className={`block border-t py-3 font-heading text-4xl font-semibold tracking-tight ${ring}`}
                      >
                        {link.name}
                      </SheetClose>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>

            {/* Drawn large and made smaller, never the other way, so its edges stay sharp. */}
            <motion.a
              href="#home"
              aria-label="Tallow, start page"
              style={calm ? { opacity: line, width: 112, top: 17 } : { scale, y }}
              className={`absolute top-0 left-0 block origin-top-left ${calm ? "" : "w-full"} ${ring}`}
            >
              <Wordmark className="w-full" />
            </motion.a>
          </div>
        </div>

        {/* Keeps the room the large name needs. Its height follows the width of the page. */}
        <div className="px-4 pt-16 sm:px-6 lg:px-8">
          <div ref={space} className="pb-5 sm:pb-8">
            {calm ? <Wordmark className="w-full" /> : <div className="aspect-[1000/262]" />}
          </div>
        </div>
      </header>
      {sample === "none" ? null : <SamplePage />}
    </div>
  )
}
