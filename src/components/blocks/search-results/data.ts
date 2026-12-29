import type { Scene } from "./drawings"

export type Kind = "photo" | "map" | "letter" | "tape" | "person"

export type Find = {
  id: string
  kind: Kind
  title: string
  text: string
  year: number
  place: string
  /** Who made it, or what someone did. */
  by: string
  ref: string
  free?: boolean
  scene?: Scene
  /** Length of a recording, in seconds. */
  seconds?: number
}

export const kinds: { id: Kind; label: string; one: string }[] = [
  { id: "photo", label: "Photographs", one: "Photograph" },
  { id: "map", label: "Maps", one: "Map" },
  { id: "letter", label: "Letters", one: "Letter" },
  { id: "tape", label: "Recordings", one: "Recording" },
  { id: "person", label: "People", one: "Person" },
]

export const FIRST_YEAR = 1860
export const LAST_YEAR = 1980
export const related = ["keeper", "storm", "lamp", "ferry", "Orla Tennant"]

type Extra = Partial<Pick<Find, "free" | "scene" | "seconds">>
let next = 0
const find = (kind: Kind, year: number, place: string, title: string, by: string, text: string, extra?: Extra): Find => {
  next += 1
  const series = { photo: "PH", map: "MP", letter: "LT", tape: "OR", person: "PE" }[kind]
  return { id: `find-${next}`, kind, title, text, year, place, by, ref: `SCA/${series}/${1100 + next * 37}`, ...extra }
}

export const finds: Find[] = [
  find("photo", 1911, "Gull Point", "Gull Point lighthouse, the night before the storm", "Orla Tennant", "Taken from the coal jetty at dusk. The lamp is lit and the relief boat has been pulled up twice as far as usual. Nine hours later the sea took the jetty and the lighthouse stood alone for eleven days.", { free: true, scene: "tower" }),
  find("photo", 1911, "Gull Point", "Relief boat off the lighthouse rocks", "Orla Tennant", "The third try at landing food for the keeper. The boat turned back.", { free: true, scene: "storm" }),
  find("photo", 1934, "Gull Point", "Looking up the lighthouse stair", "Walter Pym", "All 164 steps, shot on glass from the oil store floor.", { free: true, scene: "stairs" }),
  find("photo", 1928, "Gull Point", "The new lamp being cleaned", "Walter Pym", "The lighthouse lens came by rail in eleven crates and was put together on the grass.", { scene: "lens" }),
  find("photo", 1902, "Skerry Island", "Keeper\u2019s cottage with washing out", "Unknown", "The lighthouse keeper\u2019s family lived here until 1949.", { free: true, scene: "house" }),
  find("photo", 1956, "Port Lorne", "Harbour front on market day", "County Survey", "The painted lighthouse on the gable is the sign of the Lamp Inn.", { scene: "harbour" }),
  find("photo", 1963, "Port Lorne", "Last trip of the ferry Marigold", "County Survey", "The ferry passes the harbour lighthouse with its flags up.", { scene: "ferry" }),
  find("map", 1874, "Gull Point", "Plan for a lighthouse at Gull Point", "J. R. Cathcart, engineer", "Shows three places for the tower. The one furthest out was chosen, against the engineer\u2019s advice.", { free: true }),
  find("map", 1921, "Port Lorne", "Chart of the harbour mouth", "Harbour Board", "Depths in fathoms. The lighthouse is marked with its light: one white flash every ten seconds.", { free: true }),
  find("map", 1948, "Skerry Island", "Skerry Island, field by field", "County Survey", "Names every field on the island, with the lighthouse road in red.", {}),
  find("letter", 1911, "Gull Point", "\u201cThe sea came in at the lamp room\u201d", "Ewan Sorley to his sister", "I will tell you plainly that I did not think the lighthouse would stand. The water came in at the lamp room, which is ninety feet up, and I kept the light going with my coat held over it.", { free: true }),
  find("letter", 1875, "Gull Point", "An engineer warns the Lighthouse Board", "J. R. Cathcart to the Board", "If the Board insists on the outer rock, then let it be written down that the keeper of this lighthouse will be cut off for a week in every winter.", { free: true }),
  find("letter", 1949, "Skerry Island", "Handing back the keys", "Moira Sorley to the County", "We leave the cottage swept. The lighthouse key sticks in wet weather and wants lifting as you turn it.", {}),
  find("letter", 1932, "Port Lorne", "Complaint about the fog horn", "Residents of Quay Street", "We ask that the horn be sounded only when the ferry is out and the lighthouse cannot be seen from the church.", {}),
  find("tape", 1971, "Gull Point", "Eleven days alone in the lighthouse", "Ewan Sorley, aged 88", "He talks about the storm of 1911, burning the furniture, and the smell of the lamp oil.", { seconds: 1484, free: true }),
  find("tape", 1974, "Skerry Island", "Growing up on the lighthouse road", "Moira Sorley", "School by boat, eggs by post, and how the keeper\u2019s children learned the flash of every light.", { seconds: 2210 }),
  find("tape", 1966, "Port Lorne", "Songs from the last ferry", "Crew of the Marigold", "Four songs and a long joke. The second verse of the third names the lighthouse at Gull Point.", { seconds: 742, free: true }),
  find("person", 1883, "Gull Point", "Ewan Sorley", "Lighthouse keeper, 1883 to 1974", "Kept the lighthouse at Gull Point for thirty-one years. Named in 14 records.", {}),
  find("person", 1879, "Port Lorne", "Orla Tennant", "Photographer, 1879 to 1952", "Ran the studio on Quay Street. Her storm pictures made the lighthouse known. Named in 212 records.", {}),
  find("person", 1868, "Port Lorne", "Agnes Moray", "Ferry owner, 1868 to 1941", "Bought the Marigold with money from a storm insurance claim. Named in 9 records.", {}),
]

export type Search = {
  words: string
  years: [number, number]
  places: string[]
  free: boolean
}

export const toWords = (text: string) => text.trim().toLowerCase().split(/\s+/).filter(Boolean)

const haystack = (item: Find) => `${item.title} ${item.by} ${item.text} ${item.place} ${item.year}`.toLowerCase()

/** The finds that pass, without one kind of filter when that filter needs its own counts. */
export function search(query: Search, skip?: "years" | "places") {
  const words = toWords(query.words)
  return finds.filter((item) => {
    const text = haystack(item)
    return (
      words.every((word) => text.includes(word)) &&
      (skip === "years" || (item.year >= query.years[0] && item.year <= query.years[1])) &&
      (skip === "places" || !query.places.length || query.places.includes(item.place)) &&
      (!query.free || item.free)
    )
  })
}

export type Sort = "best" | "oldest" | "newest"

export function sortFinds(items: Find[], sort: Sort, words: string) {
  const wanted = toWords(words)
  const score = (item: Find) =>
    wanted.reduce((sum, word) => sum + (item.title.toLowerCase().includes(word) ? 1 : 0), 0)
  return [...items].sort((a, b) =>
    sort === "oldest" ? a.year - b.year : sort === "newest" ? b.year - a.year : score(b) - score(a)
  )
}
