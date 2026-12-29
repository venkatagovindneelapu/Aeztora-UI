export type FooterLink = {
  label: string
  href: string
  /** A quiet word after the link, such as a count. */
  note?: string
}

export const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Web services", href: "#" },
      { label: "Background jobs", href: "#" },
      { label: "Databases", href: "#" },
      { label: "Preview links", href: "#", note: "New" },
      { label: "Prices", href: "#" },
    ],
  },
  {
    title: "Build",
    links: [
      { label: "Quick start", href: "#" },
      { label: "Command line", href: "#" },
      { label: "API reference", href: "#" },
      { label: "Example projects", href: "#" },
      { label: "What changed", href: "#", note: "v4.2" },
    ],
  },
  {
    title: "Get help",
    links: [
      { label: "Guides", href: "#" },
      { label: "Community", href: "#" },
      { label: "Switch to Halyard", href: "#" },
      { label: "Contact support", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Jobs", href: "#", note: "3 open" },
      { label: "Security", href: "#" },
    ],
  },
]

export const legal: FooterLink[] = [
  { label: "Terms", href: "#" },
  { label: "Privacy", href: "#" },
  { label: "Cookies", href: "#" },
]

export const languages = [
  { value: "en", label: "English" },
  { value: "de", label: "Deutsch" },
  { value: "fr", label: "Français" },
  { value: "pt", label: "Português" },
  { value: "ja", label: "日本語" },
]
