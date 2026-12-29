import { StatusDot } from "@/components/ui/status"

import { LanguageSelect } from "./language-select"
import { columns, legal } from "./links"

const link =
  "rounded-sm text-muted-foreground underline-offset-4 transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"

/** A pulley with its line, seen from the side. */
function Logo() {
  return (
    <span className="flex items-center gap-2 text-base font-semibold tracking-tight">
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="size-6 fill-none stroke-current stroke-2"
      >
        <circle cx="12" cy="9" r="6" />
        <circle cx="12" cy="9" r="1.5" className="fill-current stroke-none" />
        <path d="M6 9v12M18 9v7" strokeLinecap="round" />
      </svg>
      Halyard
    </span>
  )
}

export function FooterColumns() {
  return (
    <footer className="w-full border-t bg-background text-sm text-foreground">
      <div className="mx-auto max-w-6xl sm:px-6 lg:px-8">
        <div className="grid sm:border-x lg:grid-cols-[1.35fr_3fr]">
          <div className="flex flex-col justify-between gap-8 p-6 max-lg:border-b lg:border-r lg:p-8">
            <div>
              <a
                href="#"
                aria-label="Halyard, home"
                className="inline-flex rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <Logo />
              </a>
              <p className="mt-4 max-w-60 text-pretty text-muted-foreground">
                Hosting for small web apps. Push your code and it is live in
                about forty seconds.
              </p>
            </div>
            <a href="#" className={`${link} flex w-fit items-center gap-2`}>
              <StatusDot variant="success" />
              Everything is running
            </a>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-px bg-border md:grid-cols-4"
          >
            {columns.map((column) => (
              <div key={column.title} className="bg-background p-6 lg:p-8">
                <h2 className="font-medium">{column.title}</h2>
                <ul className="mt-4 grid gap-2.5">
                  {column.links.map((item) => (
                    <li key={item.label}>
                      <a href={item.href} className={link}>
                        {item.label}
                      </a>
                      {item.note ? (
                        <span className="ml-1.5 text-xs whitespace-nowrap text-muted-foreground/80 tabular-nums">
                          {item.note}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-4 px-6 py-5 sm:px-12 lg:px-16">
          <p className="text-muted-foreground">© 2026 Halyard Hosting BV</p>
          <ul className="flex gap-5">
            {legal.map((item) => (
              <li key={item.label}>
                <a href={item.href} className={link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="ml-auto">
            <LanguageSelect />
          </div>
        </div>
      </div>
    </footer>
  )
}
