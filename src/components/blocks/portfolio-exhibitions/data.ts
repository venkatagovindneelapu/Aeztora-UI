export type Kind = "Shown" | "Printed" | "Written about"

export interface Entry {
  year: number
  kind: Kind
  title: string
  where: string
  detail: string
}

export const kinds: ("Everything" | Kind)[] = ["Everything", "Shown", "Printed", "Written about"]

/** Newest first. */
export const entries: Entry[] = [
  { year: 2026, kind: "Shown", title: "The last keeper", where: "Lantern Room, Skerra Head", detail: "41 prints, on the stairs" },
  { year: 2026, kind: "Written about", title: "A winter with nobody in it", where: "Grain, issue 48", detail: "Eight pages" },
  { year: 2025, kind: "Printed", title: "The last keeper", where: "Salt Row Press", detail: "128 pages, 900 copies" },
  { year: 2025, kind: "Shown", title: "Coast lines, with five others", where: "Westhaven Print House", detail: "7 prints" },
  { year: 2023, kind: "Shown", title: "Low water", where: "Pier Rooms, Saint Odran", detail: "22 prints" },
  { year: 2023, kind: "Written about", title: "The woman who waits for harbours", where: "The Tidal Review", detail: "Interview" },
  { year: 2022, kind: "Printed", title: "Stone, lime, slate", where: "Salt Row Press", detail: "96 pages, sold out" },
  { year: 2019, kind: "Shown", title: "Moorings, from above", where: "Crane Shed Six, Westhaven", detail: "18 prints, 2 m wide" },
  { year: 2012, kind: "Printed", title: "Keeping time", where: "Self-published", detail: "64 pages, 300 copies" },
]
