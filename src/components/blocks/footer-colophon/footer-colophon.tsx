"use client"

import { ArrowUpIcon } from "lucide-react"

import { samplePhoto } from "@/lib/sample-photos"

import { FullWidthName } from "./full-width-name"

const pages = [
  { name: "Index", href: "#index" },
  { name: "Work", href: "#work" },
  { name: "The last keeper", href: "#project" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
]

/** A strip of small prints standing on the name. Sample photos. Put your own in their place. */
const strip = ["lighthouse", "low-tide", "old-town", "sail-2", "house-3", "beach-path", "cabin", "marina", "movement"].map(samplePhoto)

const link = "underline decoration-foreground/25 underline-offset-4 outline-none transition-colors hover:decoration-foreground focus-visible:ring-3 focus-visible:ring-ring/50"

function toTop() {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" })
}

export function FooterColophon() {
  return (
    <footer className="w-full overflow-hidden bg-background text-foreground">
      <div className="@container mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t pt-5 text-sm @3xl:grid-cols-[1.7fr_1fr_1.2fr_1.2fr]">
          <div className="col-span-2 @3xl:col-span-1">
            <h2 className="text-xs text-muted-foreground">Colophon</h2>
            <p className="mt-3 max-w-xs leading-relaxed text-pretty">Photographed on sheet film and printed by hand, one at a time, in a loft that used to dry herring nets.</p>
          </div>
          <nav aria-label="Footer">
            <h2 className="text-xs text-muted-foreground">Pages</h2>
            <ul className="mt-3 space-y-1.5">
              {pages.map((page) => (
                <li key={page.href}>
                  <a href={page.href} className={link}>
                    {page.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-xs text-muted-foreground">Studio</h2>
            <address className="mt-3 leading-relaxed not-italic">
              The Net Loft
              <br />3 Ness Lane
              <br />
              Stromness, Orkney
            </address>
            <p className="mt-3 text-muted-foreground">Open on Fridays, or knock.</p>
          </div>
          <div className="max-@3xl:col-span-2">
            <h2 className="text-xs text-muted-foreground">Write or call</h2>
            <p className="mt-3">
              <a href="mailto:agnes@isbister.example" className={link}>
                agnes@isbister.example
              </a>
            </p>
            <p className="mt-1.5">
              <a href="tel:+441632960418" className={link}>
                01632 960 418
              </a>
            </p>
            <p className="mt-3 text-muted-foreground">Mornings only.</p>
          </div>
        </div>

        <div aria-hidden className="mt-16 flex items-end gap-1 sm:mt-24 sm:gap-2">
          {strip.map((photo) => (
            <img key={photo} src={photo} alt="" className="aspect-[4/3] min-w-0 flex-1 origin-bottom object-cover transition-transform duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:z-1 hover:scale-[1.9] motion-reduce:transition-none motion-reduce:hover:scale-100" />
          ))}
        </div>
        <FullWidthName>Agnes Isbister</FullWidthName>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t py-4 text-xs text-muted-foreground">
          <p>All photographs 1981 to 2026, Agnes Isbister. Please ask before you use one.</p>
          <button type="button" onClick={toTop} className="flex h-8 items-center gap-1.5 text-foreground outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
            Back to the top
            <ArrowUpIcon aria-hidden className="size-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
