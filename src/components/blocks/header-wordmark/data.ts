import { samplePhoto } from "@/lib/sample-photos"

export const links = [
  { path: "candles", name: "Candles" },
  { path: "soap", name: "Soap" },
  { path: "refill", name: "Refills" },
  { path: "shops", name: "Shops" },
]

// Sample photos. Put your own in their place.
export const goods = [
  { path: "twist", name: "Twist, box of four", price: "€18", photo: samplePhoto("candle"), alt: "Four thin red twisted candles, lit" },
  { path: "blocks", name: "Kitchen soap, cut by hand", price: "€9", photo: samplePhoto("soap"), alt: "Blocks of soap in green, yellow and pink" },
  { path: "tins", name: "Night tins", price: "€24", photo: samplePhoto("tins"), alt: "Candles in dark glass on a round tray" },
]
