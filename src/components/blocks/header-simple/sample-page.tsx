import type { Page } from "./data"

export function SamplePage({ page }: { page: Page }) {
  return (
    <main
      id="main"
      className="mx-auto max-w-6xl scroll-mt-14 px-4 py-12 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="grid gap-x-12 gap-y-8 md:grid-cols-[1fr_1.25fr]">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-balance">
            {page.title}
          </h1>
          <p className="mt-3 max-w-sm text-pretty text-muted-foreground">
            {page.text}
          </p>
        </div>
        <ul className="divide-y border-y">
          {page.rows.map((row) => (
            <li
              key={row.name}
              className="flex items-baseline justify-between gap-6 py-4"
            >
              <div className="grid gap-0.5">
                <span className="font-medium">{row.name}</span>
                <span className="text-sm text-muted-foreground">
                  {row.detail}
                </span>
              </div>
              <span className="shrink-0 text-sm font-medium tabular-nums">
                {row.value}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
