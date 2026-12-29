"use client"

import { ArrowUpIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

const pages = ["Classes", "Open studio", "Firing service", "Gift cards", "Visit"]
const elsewhere = ["Instagram", "Newsletter"]

const link =
  "rounded-sm underline-offset-4 transition-colors outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"

/** A bowl on a wheel. */
function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-base font-semibold tracking-tight">
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="size-6 fill-none stroke-current stroke-2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 6h16c0 6-3.5 9-8 9S4 12 4 6Z" className="fill-current" />
        <path d="M3 20h18" />
      </svg>
      Kiln Street
    </span>
  )
}

function toTop() {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" })
}

export function FooterSimple() {
  return (
    <footer className="w-full border-t bg-background text-sm text-foreground">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-x-10 gap-y-6 py-8 md:flex-row md:items-center md:justify-between">
          <a
            href="#"
            aria-label="Kiln Street, home"
            className="w-fit rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Logo />
          </a>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 font-medium">
              {pages.map((page) => (
                <li key={page}>
                  <a href="#" className={link}>
                    {page}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center justify-between gap-6 border-t py-4 text-muted-foreground">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
            <p>© 2026 Kiln Street Pottery</p>
            <p>40 Kiln Street, Bristol</p>
            <ul className="flex gap-4">
              {elsewhere.map((place) => (
                <li key={place}>
                  <a href="#" className={link}>
                    {place}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Button
            variant="outline"
            size="icon"
            aria-label="Back to the top"
            onClick={toTop}
          >
            <ArrowUpIcon />
          </Button>
        </div>
      </div>
    </footer>
  )
}
