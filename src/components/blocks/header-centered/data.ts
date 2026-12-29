export const leftLinks = ["Issues", "Stories", "Charts"] as const
export const rightLinks = ["Shop", "About"] as const
export type PageName = (typeof leftLinks)[number] | (typeof rightLinks)[number]

export const stories = [
  { title: "The last keepers of Skerryvore", section: "Lighthouses", issue: 19, minutes: 14 },
  { title: "How to read a tide table", section: "Charts", issue: 19, minutes: 6 },
  { title: "A winter aboard the herring drifter Reaper", section: "Working boats", issue: 19, minutes: 18 },
  { title: "Kelp, and the people who cut it", section: "Shore", issue: 18, minutes: 11 },
  { title: "Forty fathoms: a history of the sounding line", section: "Charts", issue: 17, minutes: 9 },
  { title: "The ferry that only runs at slack water", section: "Working boats", issue: 16, minutes: 7 },
  { title: "Lamp oil, lenses and one very long night", section: "Lighthouses", issue: 15, minutes: 12 },
  { title: "Salt pans of the north shore", section: "Shore", issue: 14, minutes: 8 },
]

export const contents = [
  { title: "The last keepers of Skerryvore", by: "Words by Mairi Oduya", page: 8 },
  { title: "How to read a tide table", by: "A chart by the studio", page: 26 },
  { title: "A winter aboard the Reaper", by: "Words by Tomasz Brandt", page: 34 },
  { title: "Notes from the sounding line", by: "Letters from readers", page: 58 },
  { title: "The back page: knots worth knowing", by: "Drawn by Ines Calder", page: 72 },
]

/** Depth lines around a rock, from the shore out. Each is one closed line. */
export const depths = [
  { d: "M214 150c10-22 40-30 62-18s30 38 14 58-50 24-68 8-18-26-8-48Z", fathoms: 2 },
  { d: "M182 140c16-40 74-56 116-34s54 72 24 108-92 44-126 14-30-48-14-88Z", fathoms: 5 },
  { d: "M146 128c24-58 112-82 174-50s78 106 34 158-136 64-186 20-46-70-22-128Z", fathoms: 10 },
  { d: "M108 116c32-78 152-108 234-66s102 140 44 208-180 84-246 26-62-90-32-168Z", fathoms: 20 },
  { d: "M68 104c40-98 194-134 296-82s126 174 54 258-224 104-306 32-78-110-44-208Z", fathoms: 40 },
]
