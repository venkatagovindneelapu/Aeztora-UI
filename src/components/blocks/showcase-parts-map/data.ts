export interface Part {
  id: string
  name: string
  from: string
  note: string
  photo: string
  alt: string
  /** Kilometres from the bakery in a straight line. */
  km: number
  /** Direction from the bakery in degrees, clockwise from north. */
  bearing: number
  grams: number
}

/** Everything in one loaf, nearest first. Sample places and photos: put your own in their place. */
export const parts: Part[] = [
  { id: "water", name: "Water", from: "Spring at Hollin Tarn", note: "Runs down a pipe from the hill. It is why the crumb is soft.", photo: "lake", alt: "A still mountain lake with pines around it", km: 6, bearing: 292, grams: 370 },
  { id: "honey", name: "Honey", from: "Garden of Morag Bell", note: "Eleven hives. She brings the jars on Tuesdays and takes bread home.", photo: "garden-before", alt: "A garden path between roses and yellow flowers", km: 14, bearing: 48, grams: 14 },
  { id: "wood", name: "Beech for the oven", from: "Skelwith wood", note: "Two years dry. One basket bakes ninety loaves.", photo: "forest", alt: "Tall trees on both sides of a misty river", km: 23, bearing: 172, grams: 0 },
  { id: "wheat", name: "Wheat flour", from: "Stainby mill", note: "Ground between stones on Mondays, so ours is never older than a week.", photo: "cottage", alt: "A stone mill house with white windows", km: 31, bearing: 98, grams: 430 },
  { id: "rye", name: "Rye", from: "Sandside farm", note: "It grows in the sand behind the dunes, where nothing else wants to.", photo: "beach-path", alt: "A sandy path through tall grass towards the sea", km: 47, bearing: 228, grams: 90 },
  { id: "butter", name: "Butter for the tin", from: "Uldale dairy", note: "Eighteen cows that all have names. The butter only has a date.", photo: "fjord", alt: "Green pastures above a narrow blue bay", km: 62, bearing: 14, grams: 6 },
  { id: "salt", name: "Sea salt", from: "Pans at Ravenglass", note: "Dried by wind first and by fire last. The furthest thing in the loaf.", photo: "coast", alt: "A long coast with a white line of surf", km: 86, bearing: 262, grams: 10 },
]

export const rings = [10, 25, 50, 100]

/** The bakery itself takes up the middle, and rings further out stand closer together. Gives a share of the radius. */
export const reach = (km: number) => 0.2 + 0.8 * Math.sqrt(km / 100)

/** The place of a part on a map of 200 by 200 with the bakery in the middle. */
export function placeOf({ km, bearing }: Part) {
  const angle = (bearing * Math.PI) / 180
  const r = reach(km) * 96
  return { x: Math.round((100 + Math.sin(angle) * r) * 100) / 100, y: Math.round((100 - Math.cos(angle) * r) * 100) / 100 }
}
