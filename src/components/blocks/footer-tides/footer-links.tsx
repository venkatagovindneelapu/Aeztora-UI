const GROUPS = [
  { title: "Stay", links: [{ name: "Lighthouses", href: "#search" }, { name: "Cabins", href: "#search" }, { name: "Boats", href: "#search" }, { name: "Cottages", href: "#search" }] },
  { title: "Your trip", links: [{ name: "Upcoming trips", href: "#trips" }, { name: "Write a review", href: "#trips" }, { name: "Cancel or change", href: "#trips" }, { name: "Ferry times", href: "#trips" }] },
  { title: "Hosting", links: [{ name: "Your calendar", href: "#host" }, { name: "List a place", href: "#host" }, { name: "Damage cover", href: "#host" }] },
  { title: "Tidestead", links: [{ name: "Home", href: "#home" }, { name: "How we choose places", href: "#home" }, { name: "Jobs in Port Harra", href: "#home" }] },
]

export function FooterLinks() {
  return (
    <nav aria-label="Footer" className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[repeat(4,minmax(0,1fr))_1.4fr]">
      {GROUPS.map((group) => (
        <div key={group.title}>
          <h3 className="text-sm font-medium">{group.title}</h3>
          <ul className="mt-2.5">
            {group.links.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="flex min-h-8 items-center text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <address className="text-sm not-italic max-lg:col-span-2">
        <span className="font-medium">Stuck on an island?</span>
        <a href="tel:+15550142270" className="mt-2.5 block font-heading text-2xl font-semibold tracking-tight underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
          +1 555 014 2270
        </a>
        <span className="mt-2 block text-muted-foreground">Someone in the harbour office picks up, day and night.</span>
      </address>
    </nav>
  )
}
