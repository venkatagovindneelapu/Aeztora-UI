import { samplePhoto } from "@/lib/sample-photos"

export type Colour = {
  id: string
  /** Five letters fill the page best. */
  word: string
  photo: string
  text: string
  pieces: string
  /** Size of the letters as a share of the width, so every word is as wide as the page. */
  size: number
}

// Sample photos. Put your own in their place: not too pale and not too dark.
export const colours: Colour[] = [
  { id: "dunes", word: "DUNES", photo: samplePhoto("dunes"), text: "Dyed with madder root, warm and a little dusty.", pieces: "9 pieces", size: 30.8 },
  { id: "fjord", word: "FJORD", photo: samplePhoto("fjord"), text: "Deep green wool with a blue thread in every row.", pieces: "14 pieces", size: 31.9 },
  { id: "ember", word: "EMBER", photo: samplePhoto("ridge"), text: "Three oranges, twisted together by hand.", pieces: "6 pieces", size: 30.3 },
  { id: "tide", word: "OCEAN", photo: samplePhoto("wave"), text: "The blue of cold water, heavier than the others.", pieces: "11 pieces", size: 29.9 },
]
