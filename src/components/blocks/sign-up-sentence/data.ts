import { samplePhoto } from "@/lib/sample-photos"

export const brand = "Marketrow"

/** What people make. Each trade has its own photo. Sample photos. Put your own in their place. */
export const trades = [
  { value: "bake bread", photo: samplePhoto("bread"), alt: "A sourdough loaf cut in half on a dark board", goods: "bread" },
  { value: "throw pots", photo: samplePhoto("workshop"), alt: "Two hands shaping a bowl on a potter's wheel", goods: "pots" },
  { value: "boil soap", photo: samplePhoto("soap"), alt: "Bars of handmade soap in green, pink and cream", goods: "soap" },
  { value: "roast coffee", photo: samplePhoto("beans"), alt: "A paper bag of coffee beans in low sun", goods: "coffee" },
  { value: "weave blankets", photo: samplePhoto("blanket"), alt: "Folded wool blankets with long fringes", goods: "blankets" },
]

export const buyers = ["my neighbours", "small shops", "anyone who asks"]

/** The address people get, made from their name and trade. */
export const toAddress = (name: string, goods: string) => {
  const clean = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  return `${clean || "your-name"}-${goods}.marketrow.shop`
}
