/** Paints and woods, taken from theme tokens. The lightness is fixed, so a color keeps its name in dark mode. */
export const colors = {
  brick: { name: "Brick", value: "oklch(from var(--chart-4) 0.55 0.145 calc(h + 20))" },
  ochre: { name: "Ochre", value: "oklch(from var(--chart-2) 0.74 0.13 h)" },
  pine: { name: "Pine", value: "oklch(from var(--chart-3) 0.48 0.07 h)" },
  cobalt: { name: "Cobalt", value: "oklch(from var(--chart-1) 0.53 0.17 h)" },
  bone: { name: "Bone", value: "oklch(from var(--chart-2) 0.88 0.035 h)" },
  soot: { name: "Soot", value: "oklch(from var(--chart-1) 0.42 0.015 h)" },
} as const
export type ColorId = keyof typeof colors

export type Shape = "lounge" | "stool" | "table" | "shelf" | "bench" | "stand"

export type Option = { id: string; name: string; size: string; extra: number }

export type Product = {
  id: Shape
  name: string
  kind: string
  line: string
  price: number
  colors: ColorId[]
  option: { label: string; choices: Option[] }
  about: string
  facts: [string, string][]
  /** Pieces ready to send, by color and choice, such as "pine-low". Anything not listed has plenty. */
  few: Record<string, number>
}

export const products: Product[] = [
  {
    id: "lounge",
    name: "Tolv lounge chair",
    kind: "Seating",
    line: "Twelve parts, no screws in sight.",
    price: 640,
    colors: ["brick", "pine", "bone", "soot"],
    option: {
      label: "Seat height",
      choices: [
        { id: "low", name: "Low", size: "13 in", extra: 0 },
        { id: "standard", name: "Standard", size: "16 in", extra: 0 },
        { id: "high", name: "High", size: "18 in", extra: 40 },
      ],
    },
    about: "A deep seat on a bent steel frame. The wool cover zips off for the wash, and every part can be ordered again.",
    facts: [["Size, in", "29 × 31 × 30"], ["Weight", "24 lb"], ["Holds", "290 lb"]],
    few: { "brick-low": 2, "bone-high": 0, "soot-high": 1 },
  },
  {
    id: "stool",
    name: "Pall stool",
    kind: "Seating",
    line: "Stacks six high.",
    price: 118,
    colors: ["ochre", "cobalt", "soot"],
    option: {
      label: "Height",
      choices: [
        { id: "seat", name: "Table", size: "18 in", extra: 0 },
        { id: "counter", name: "Counter", size: "26 in", extra: 24 },
      ],
    },
    about: "Three legs, so it never rocks on an old floor. Painted beech, with a felt ring under each foot.",
    facts: [["Seat", "13 in across"], ["Weight", "7 lb"], ["Holds", "260 lb"]],
    few: { "cobalt-counter": 0, "ochre-seat": 5 },
  },
  {
    id: "table",
    name: "Skiva side table",
    kind: "Tables",
    line: "A top that lifts off as a tray.",
    price: 196,
    colors: ["pine", "bone", "brick"],
    option: {
      label: "Width",
      choices: [
        { id: "small", name: "Small", size: "16 in", extra: 0 },
        { id: "large", name: "Large", size: "22 in", extra: 45 },
      ],
    },
    about: "Powder-coated steel. The tray has a raised edge, so a cup stays on it on the way to the kitchen.",
    facts: [["Height", "19 in"], ["Weight", "11 lb"], ["Care", "Damp cloth"]],
    few: { "brick-large": 1 },
  },
  {
    id: "shelf",
    name: "Rand wall shelf",
    kind: "Storage",
    line: "Hangs on two hooks.",
    price: 284,
    colors: ["cobalt", "bone", "soot"],
    option: {
      label: "Shelves",
      choices: [
        { id: "two", name: "Two", size: "22 in", extra: 0 },
        { id: "three", name: "Three", size: "33 in", extra: 76 },
      ],
    },
    about: "Oak boards slide into a folded steel frame. Move a board in a minute, with no tools.",
    facts: [["Width", "31 in"], ["Depth", "9 in"], ["Holds", "44 lb a board"]],
    few: { "bone-three": 3 },
  },
  {
    id: "stand",
    name: "Gren coat stand",
    kind: "Storage",
    line: "Seven pegs, one turned post.",
    price: 228,
    colors: ["bone", "brick", "pine"],
    option: {
      label: "Height",
      choices: [
        { id: "child", name: "Child", size: "47 in", extra: 0 },
        { id: "full", name: "Full", size: "68 in", extra: 40 },
      ],
    },
    about: "The heavy foot keeps it upright with every peg on one side loaded. The pegs unscrew for moving day.",
    facts: [["Foot", "15 in across"], ["Weight", "15 lb"], ["Wood", "Ash"]],
    few: { "brick-full": 4 },
  },
  {
    id: "bench",
    name: "Lang hall bench",
    kind: "Seating",
    line: "Shoes under, coats over.",
    price: 352,
    colors: ["ochre", "pine", "soot"],
    option: {
      label: "Length",
      choices: [
        { id: "two", name: "For two", size: "39 in", extra: 0 },
        { id: "three", name: "For three", size: "55 in", extra: 90 },
      ],
    },
    about: "A solid ash seat with a slatted rack below. The rack comes out to sweep.",
    facts: [["Height", "17 in"], ["Depth", "14 in"], ["Holds", "440 lb"]],
    few: { "pine-three": 0, "ochre-three": 2 },
  },
]

export const productOf = (id: Shape) => products.find((item) => item.id === id) ?? products[0]

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
export const money = (value: number) => dollars.format(value)

export type Choice = { color: ColorId; option: string }

export const stockOf = (product: Product, { color, option }: Choice) => product.few[`${color}-${option}`] ?? 24

export const priceOf = (product: Product, option: string) =>
  product.price + (product.option.choices.find((item) => item.id === option)?.extra ?? 0)

/** The first choice that can be bought in a color. */
export const firstOption = (product: Product, color: ColorId) =>
  product.option.choices.find((item) => stockOf(product, { color, option: item.id }) > 0)?.id ?? product.option.choices[0].id
