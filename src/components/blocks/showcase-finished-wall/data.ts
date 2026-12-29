export type Clay = "Stoneware" | "Porcelain" | "Red clay"

export interface Piece {
  id: string
  name: string
  photo: string
  alt: string
  maker: string
  place: string
  clay: Clay
  /** Clay that went in, in grams. */
  grams: number
  hours: number
}

/** Price of one kilogram of each clay. */
export const perKilo: Record<Clay, number> = { Stoneware: 2.4, Porcelain: 4.6, "Red clay": 1.9 }

/** Sample photos and makers. Put the work of your own customers in their place. */
export const pieces: Piece[] = [
  { id: "plate", name: "Set of eight", photo: "plate", alt: "A flat grey plate with a dark brown rim", maker: "Omar Haddad", place: "Lyon", clay: "Stoneware", grams: 7200, hours: 14 },
  { id: "cup", name: "Beach cup", photo: "speckled-mug", alt: "A round cup without a handle, sand coloured with dark speckles", maker: "Jonah Pryce", place: "Tenby", clay: "Stoneware", grams: 320, hours: 1.5 },
  { id: "teapot", name: "First teapot", photo: "teapot", alt: "A round red clay teapot on a dark wooden tray", maker: "Mei Tanaka", place: "Leeds", clay: "Red clay", grams: 640, hours: 9 },
  { id: "bowl", name: "Sunday bowl", photo: "bowl", alt: "A plain cream bowl on a white table", maker: "Hanne Dahl", place: "Aarhus", clay: "Stoneware", grams: 1100, hours: 2.5 },
  { id: "pitcher", name: "Polka jug", photo: "pitcher", alt: "A white jug with large blue dots on a wooden table", maker: "Marit Solheim", place: "Bergen", clay: "Porcelain", grams: 1350, hours: 5.5 },
  { id: "vase", name: "One stem", photo: "vase", alt: "A small dark blue vase with a long thin neck", maker: "Ingrid Moe", place: "Oslo", clay: "Porcelain", grams: 480, hours: 4 },
  { id: "splash", name: "Splash dish", photo: "still-3", alt: "A white dish with a wavy splashing rim, full of lemons", maker: "Paloma Reyes", place: "Cádiz", clay: "Porcelain", grams: 1700, hours: 7 },
  { id: "dripper", name: "Coffee cone", photo: "dripper", alt: "A white coffee cone with a handle over a glass jug", maker: "Kenji Mori", place: "Utrecht", clay: "Porcelain", grams: 560, hours: 6 },
  { id: "tiles", name: "Hall floor", photo: "tiles", alt: "Green and white tiles with a flower pattern", maker: "Leila Aziz", place: "Porto", clay: "Red clay", grams: 46000, hours: 62 },
  { id: "red", name: "Poppy vase", photo: "still-4", alt: "A wine red vase with poppies at a window", maker: "Sofie Brandt", place: "Kiel", clay: "Red clay", grams: 900, hours: 3 },
  { id: "tins", name: "Desk pots", photo: "tins", alt: "Small patterned pots with lids on a round tray", maker: "Callum Reid", place: "Oban", clay: "Stoneware", grams: 1450, hours: 8 },
  { id: "coffee", name: "Saucer pair", photo: "pour", alt: "Coffee poured into a white cup on a saucer", maker: "Noor Visser", place: "Delft", clay: "Porcelain", grams: 610, hours: 3.5 },
]
