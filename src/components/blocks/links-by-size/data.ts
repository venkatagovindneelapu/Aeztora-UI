// Sample photos. Put your own in their place.
export type LinkItem = {
  id: string
  name: string
  /** How often it was pressed in the last seven days. */
  presses: number
  /** How many days ago it was put on the page. */
  age: number
  since: string
}

export const links: LinkItem[] = [
  { id: "oven", name: "In the oven now", presses: 4210, age: 0, since: "Today" },
  { id: "order", name: "Order for Saturday", presses: 2980, age: 40, since: "In March" },
  { id: "open", name: "Open until 17:00", presses: 1640, age: 210, since: "Last autumn" },
  { id: "class", name: "Bread class", presses: 870, age: 3, since: "On Monday" },
  { id: "flour", name: "Our flour", presses: 420, age: 95, since: "In January" },
  { id: "work", name: "Work here", presses: 260, age: 9, since: "Last week" },
  { id: "write", name: "Write to us", presses: 140, age: 400, since: "Last year" },
]

export const sorts = [
  { id: "pressed", name: "Most pressed" },
  { id: "new", name: "Newest" },
  { id: "abc", name: "A to Z" },
] as const
export type Sort = (typeof sorts)[number]["id"]

/** The order of the links, and how large each one stands: 1 is the largest, 0 the smallest. */
export function arrange(sort: Sort) {
  const top = Math.max(...links.map((link) => link.presses))
  const size = (link: LinkItem, place: number) => (sort === "pressed" ? link.presses / top : sort === "new" ? Math.pow(0.62, place) : 0.32)
  return [...links]
    .sort((a, b) => (sort === "pressed" ? b.presses - a.presses : sort === "new" ? a.age - b.age : a.name.localeCompare(b.name, "en")))
    .map((link, place) => ({ link, size: size(link, place) }))
}

export const oven = [
  { name: "Rye with caraway", ready: "Ready at 10:40", left: "18 loaves", photo: "bread", alt: "Cut loaf of dark bread with an open crumb" },
  { name: "Long white", ready: "Ready at 11:15", left: "40 loaves", photo: "bread-board", alt: "Wooden board with a knife and vegetables" },
]

export const loaves = [
  { id: "rye", name: "Rye with caraway", price: 6.5 },
  { id: "white", name: "Long white", price: 3.8 },
  { id: "bun", name: "Cardamom bun", price: 3.2 },
]

export const hours = [
  { days: "Tuesday to Friday", time: "7:00 to 17:00" },
  { days: "Saturday", time: "7:00 to 13:00" },
  { days: "Sunday and Monday", time: "We sleep" },
]
