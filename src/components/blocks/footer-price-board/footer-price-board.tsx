import { links } from "./data"
import { PriceBoard } from "./price-board"

const link = "inline-flex min-h-8 items-center rounded-sm outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"

export function FooterPriceBoard() {
  return (
    <footer className="w-full border-t bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <PriceBoard />
        <div className="grid gap-x-10 gap-y-10 grid-cols-2 pt-14 pb-16 lg:grid-cols-[2fr_1fr_1fr_1.2fr]">
          <div className="max-lg:col-span-2">
            <svg viewBox="0 0 24 24" aria-hidden className="size-9">
              <path d="M5 3v18M19 3v18" stroke="currentColor" strokeWidth="2.5" />
              <path d="M5 8.5h14" stroke="currentColor" strokeWidth="5" />
              <path d="M8 15.5h8M8 19.5h8" stroke="var(--brand)" strokeWidth="2" />
            </svg>
            <p className="mt-5 max-w-sm font-heading text-2xl font-semibold tracking-tight text-balance">Penstock is a gate on a river of money.</p>
            <p className="mt-2 max-w-xs text-sm text-pretty text-muted-foreground">A penstock is the gate that decides how much water reaches the mill. We liked the idea.</p>
          </div>
          {links.map((group) => (
            <nav key={group.title} aria-label={group.title} className="text-sm">
              <h3 className="font-medium">{group.title}</h3>
              <ul className="mt-2 text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className={link}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <address className="text-sm text-muted-foreground not-italic">
            <span className="block font-medium text-foreground">Say hello</span>
            <a href="mailto:hello@penstock.example" className={`${link} mt-2`}>hello@penstock.example</a>
            <span className="block pt-1.5 leading-relaxed">Mill Lane 4, second floor<br />Bergen, Norway</span>
          </address>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t pt-6 text-xs text-muted-foreground">
          <p>© 2026 Penstock AS. Sample prices, for show.</p>
          <p>We read your bill. We never read your code or your customers&apos; data.</p>
        </div>
      </div>
    </footer>
  )
}
