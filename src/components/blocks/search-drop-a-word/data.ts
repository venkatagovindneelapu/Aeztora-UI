// Sample photos. Put your own in their place.
export type Thing = { id: string; name: string; price: number; photo: string; alt: string; words: string[] }

export const firstSearch = "black steel kettle 2 litre"

/** The words people can find each thing by. */
export const things: Thing[] = [
  { id: "stove-kettle", name: "Stove kettle", price: 64, photo: "kettle", alt: "Bright steel kettle on a stove", words: ["steel", "silver", "kettle", "2 litre", "stove"] },
  { id: "pouring-kettle", name: "Pouring kettle", price: 88, photo: "gooseneck", alt: "Black kettle with a thin spout", words: ["black", "steel", "kettle", "1 litre", "coffee"] },
  { id: "pan", name: "Everyday pan", price: 52, photo: "pan", alt: "Black pan with a wooden handle", words: ["black", "steel", "pan", "2 litre", "stove"] },
  { id: "scale-kettle", name: "Kettle on a scale", price: 119, photo: "gooseneck-top", alt: "Small steel kettle seen from above", words: ["steel", "silver", "kettle", "1 litre", "coffee"] },
  { id: "pitcher", name: "Dotted pitcher", price: 46, photo: "pitcher", alt: "White pitcher with blue dots", words: ["blue", "white", "pitcher", "clay", "2 litre"] },
  { id: "teapot", name: "Red clay teapot", price: 58, photo: "teapot", alt: "Red clay teapot on a wooden tray", words: ["red", "clay", "teapot", "1 litre", "tea"] },
  { id: "enamel-mug", name: "Enamel mug", price: 14, photo: "enamel", alt: "White enamel mug on a table", words: ["white", "enamel", "steel", "mug"] },
  { id: "knife", name: "Chef's knife", price: 96, photo: "knife", alt: "Steel knife on dark cloth", words: ["steel", "silver", "black", "knife"] },
  { id: "speckled-mug", name: "Speckled cup", price: 22, photo: "speckled-mug", alt: "Speckled cup without a handle", words: ["white", "clay", "mug", "cup"] },
  { id: "mill", name: "Pepper mill", price: 39, photo: "mill", alt: "Black pepper mill", words: ["black", "wood", "mill", "pepper"] },
  { id: "dripper", name: "Coffee dripper", price: 28, photo: "dripper", alt: "White dripper on a glass pot", words: ["white", "clay", "coffee", "dripper"] },
  { id: "grinder", name: "Hand grinder", price: 74, photo: "grinder", alt: "Coffee grinder full of beans", words: ["black", "steel", "coffee", "grinder"] },
]

const units: Record<string, string> = { litre: "litre", litres: "litre", l: "litre", liter: "litre", liters: "litre" }
const small = new Set(["a", "an", "the", "for", "with", "of", "and", "in"])

/** Cuts a search into words. A number stays with its unit, so "2 litre" is one word. */
export function toWords(text: string) {
  const parts = text.toLowerCase().replace(/(\d)([a-z])/g, "$1 $2").match(/[\p{L}\p{N}']+/gu) ?? []
  const words: string[] = []
  for (let at = 0; at < parts.length; at++) {
    const unit = units[parts[at + 1] ?? ""]
    if (/^\d+$/.test(parts[at]) && unit) {
      words.push(`${parts[at]} ${unit}`)
      at++
    } else if (!small.has(parts[at])) words.push(parts[at])
  }
  return [...new Set(words)].slice(0, 6)
}

/** A word also counts in the plural, so "kettles" finds a kettle. */
export const fits = (thing: Thing, word: string) => thing.words.some((own) => own === word || `${own}s` === word)

export const thatFit = (words: string[]) => (words.length ? things.filter((thing) => words.every((word) => fits(thing, word))) : [])

export const numbers = ["No", "One", "Two", "Three", "Four", "Five", "Six"]
