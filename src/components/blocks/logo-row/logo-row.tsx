import { ArrowUpRightIcon } from "lucide-react"

import { customers } from "./data"

/**
 * Marks sit in cells of one ruled sheet, so names of any length look even.
 * Every cell draws its top and left line and moves up under the sheet's own edge, so any number of columns works.
 */
export function LogoRow() {
  return (
    <section
      aria-labelledby="logo-row-title"
      className="w-full bg-background px-4 py-14 text-foreground sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
          <h2 id="logo-row-title" className="font-medium">
            3,400 teams plan their week in Tandem
          </h2>
          <a
            href="#"
            className="rounded-sm text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Read how they use it
          </a>
        </div>
        <ul className="mt-5 grid grid-cols-2 overflow-hidden border-y sm:rounded-xl sm:border md:grid-cols-5">
          {customers.map((customer) => (
            <li
              key={customer.id}
              className="-mt-px -ml-px border-t border-l"
            >
              <a
                href="#"
                className="group grid h-24 place-items-center px-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:h-28"
              >
                <span
                  aria-hidden
                  className="flex h-8 items-center whitespace-nowrap max-sm:scale-85 transition-[opacity,translate] duration-200 [grid-area:1/1] group-hover:-translate-y-1 group-hover:opacity-0 group-focus-visible:-translate-y-1 group-focus-visible:opacity-0 motion-reduce:translate-y-0!"
                >
                  {customer.mark}
                </span>
                <span className="grid translate-y-1 justify-items-center gap-0.5 text-center text-sm opacity-0 transition-[opacity,translate] duration-200 [grid-area:1/1] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:translate-y-0!">
                  <span className="flex items-center gap-1 font-medium">
                    {customer.name}
                    <ArrowUpRightIcon
                      aria-hidden
                      className="size-3.5 text-muted-foreground"
                    />
                  </span>
                  <span className="text-xs text-balance text-muted-foreground">
                    {customer.use}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
