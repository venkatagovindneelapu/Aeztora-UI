/** The part that never changes. Put your own domain here. */
export const DOMAIN = ".marlo.page"

/** Sample answers. Ask your own server instead. */
const taken = ["mira", "bakery", "studio", "tomas", "ruth", "garden", "piano", "yoga", "hello", "marlo", "sunday"]

export type Verdict = { state: "empty" | "short" | "taken" | "free"; text: string }

export const tidy = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9-]/g, "")
    .slice(0, 22)

export function check(name: string): Verdict {
  if (!name) return { state: "empty", text: "Type the name people know you by." }
  if (name.length < 3) return { state: "short", text: "Three letters or more, please." }
  if (taken.includes(name)) return { state: "taken", text: "Somebody lives there already." }
  return { state: "free", text: "It is free. Nobody has ever used it." }
}

/** Three close addresses that are free. */
export function nearby(name: string) {
  // Cut short, so the longest ending still fits in 22 letters.
  const root = name.length < 3 ? "maple-lane" : name.slice(0, 14).replace(/-+$/, "")
  return [`${root}-at-home`, `hello-${root}`, `${root}-and-co`]
}

/** How wide a line gets, in em. A guess per letter is enough to choose the size, and it needs no measuring. */
export function lineWidth(text: string) {
  return [...text].reduce((sum, letter) => sum + ("mw".includes(letter) ? 0.83 : "ijl.t-frI1".includes(letter) ? 0.3 : 0.555), 0)
}

/** "mira-bakes" becomes "Mira bakes". */
export const asTitle = (name: string) => {
  const words = name.replace(/-+/g, " ").trim()
  return words ? words[0].toUpperCase() + words.slice(1) : "Your name"
}
