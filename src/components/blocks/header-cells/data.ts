export const studio = "Klonk"

/** `also` lists pages that belong to this link, so it stays marked while one of them is open. */
export const links = [
  { path: "work", name: "Work", fact: "12 projects", also: ["case"] },
  { path: "studio", name: "Studio", fact: "8 people", also: [] },
  { path: "contact", name: "Contact", fact: "2 places in spring", also: [] },
]

/** The menu on a phone. One screen-wide slab each. */
export const slabs = [
  { path: "home", word: "HOME" },
  { path: "work", word: "WORK" },
  { path: "case", word: "GRAVEYARD" },
  { path: "studio", word: "STUDIO" },
  { path: "contact", word: "CONTACT" },
]
