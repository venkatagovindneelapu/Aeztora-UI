export type ShelfId = "kitchen" | "light" | "seats"
export type Product = {
  id: string
  shelf: ShelfId
  name: string
  photo: string
  alt: string
  price: number
  stock: number
  onSale: boolean
  sold: number
}

export const shelves: { id: ShelfId; name: string; photo: string }[] = [
  { id: "kitchen", name: "Kitchen", photo: "kitchen" },
  { id: "light", name: "Light", photo: "lamp-evening" },
  { id: "seats", name: "Seats", photo: "sitting-room" },
]

// Sample photos. Put your own in their place.
export const firstProducts: Product[] = [
  { id: "kettle", shelf: "kitchen", name: "Kettle, 1.2 litres", photo: "kettle", alt: "An old steel kettle with a black handle", price: 68, stock: 14, onSale: true, sold: 9 },
  { id: "mug", shelf: "kitchen", name: "Speckled mug", photo: "speckled-mug", alt: "A mug with small dark speckles", price: 22, stock: 61, onSale: true, sold: 34 },
  { id: "board", shelf: "kitchen", name: "Bread board, oak", photo: "bread-board", alt: "A round wooden board beside a knife and vegetables", price: 45, stock: 3, onSale: true, sold: 6 },
  { id: "pan", shelf: "kitchen", name: "Iron pan, 26 cm", photo: "pan", alt: "A dark pan with a wooden handle", price: 84, stock: 0, onSale: false, sold: 11 },
  { id: "desk", shelf: "light", name: "Desk lamp", photo: "lamp-desk", alt: "A black desk lamp next to a laptop", price: 129, stock: 8, onSale: true, sold: 5 },
  { id: "bedside", shelf: "light", name: "Bedside lamp", photo: "lamp-bedside", alt: "A copper lamp beside a bed", price: 96, stock: 12, onSale: true, sold: 7 },
  { id: "candle", shelf: "light", name: "Twisted candles, four", photo: "candle", alt: "Four red twisted candles", price: 14, stock: 120, onSale: true, sold: 58 },
  { id: "chair", shelf: "seats", name: "Step stool, painted", photo: "chair-2", alt: "A white painted wooden stool", price: 140, stock: 4, onSale: true, sold: 2 },
  { id: "stool", shelf: "seats", name: "Kitchen stool", photo: "stool", alt: "A tall round wooden stool", price: 110, stock: 9, onSale: true, sold: 4 },
]

export const orders: { id: string; who: string; town: string; items: [string, number][] }[] = [
  { id: "2087", who: "Lena Farrow", town: "Whitby", items: [["mug", 4], ["board", 1]] },
  { id: "2086", who: "Marcus Hale", town: "Leith", items: [["desk", 1]] },
  { id: "2085", who: "Yara Quist", town: "Malmö", items: [["candle", 6], ["bedside", 2]] },
  { id: "2084", who: "Colm Brady", town: "Cork", items: [["stool", 2]] },
  { id: "2083", who: "Ewa Novy", town: "Brno", items: [["kettle", 1], ["mug", 2]] },
]

export const rules = [
  { id: "low", name: "Warn me about low stock", note: "When five or fewer are left" },
  { id: "hide", name: "Hide what is sold out", note: "It comes back by itself with new stock" },
  { id: "round", name: "Free delivery over $120", note: "Shown in the cart and on each product" },
]

export const money = (amount: number) => amount.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
