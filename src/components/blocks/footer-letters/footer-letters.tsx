"use client"

import { ArrowUpIcon } from "lucide-react"

import { CopyButton } from "@/components/ui/copy-button"

import { email, hours, pages, phone } from "./data"
import { ElasticName } from "./elastic-name"

const link =
  "underline decoration-transparent decoration-2 underline-offset-4 outline-none transition-colors hover:decoration-current focus-visible:ring-3 focus-visible:ring-ring"

export function FooterLetters() {
  return (
    <footer className="w-full border-t bg-background text-foreground">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.6fr_1fr_1fr_auto]">
        <div className="col-span-2 lg:col-span-1">
          <h2 className="text-sm text-muted-foreground">Write or ring</h2>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            <a href="mailto:hallo@klonk.example" className={link}>
              {email}
            </a>
            <CopyButton value={email} aria-label="Copy the email address" />
          </p>
          <p className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            <a href="tel:+31105550188" className={link}>
              {phone}
            </a>
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm text-muted-foreground">Pages</h2>
          <ul className="mt-2 text-lg font-medium">
            {pages.map((page) => (
              <li key={page.path}>
                <a href={`#${page.path}`} className={`${link} inline-flex h-8 items-center`}>
                  {page.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm text-muted-foreground">Door</h2>
          <address className="mt-2 text-lg leading-8 font-medium not-italic">
            Keilekade 41
            <br />
            3029 AJ Rotterdam
          </address>
          <dl className="mt-3 space-y-1.5 text-sm">
            {hours.map((row) => (
              <div key={row.days}>
                <dt className="text-muted-foreground">{row.days}</dt>
                <dd className="tabular-nums">{row.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group/up col-span-2 flex h-14 cursor-pointer items-center justify-between gap-4 self-start bg-foreground px-5 font-semibold text-background outline-none focus-visible:ring-3 focus-visible:ring-ring lg:col-span-1 lg:size-28 lg:flex-col lg:items-start lg:p-3"
        >
          <ArrowUpIcon className="size-6 transition-transform duration-200 group-hover/up:-translate-y-1 motion-reduce:transition-none max-lg:order-1 lg:size-8" />
          Back up
        </button>
      </div>

      <div className="px-4 sm:px-6">
        <ElasticName />
        <p className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-4 text-sm text-muted-foreground">
          <span>© 2026 Klonk B.V.</span>
          <span>Chamber of Commerce 81 204 663</span>
          <span>No cookies. We bake on Thursdays.</span>
        </p>
      </div>
    </footer>
  )
}
