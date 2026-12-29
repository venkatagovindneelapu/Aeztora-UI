import { AccessibilityIcon, BellRingIcon, FootprintsIcon, MapPinIcon, MoonIcon, TypeIcon, type LucideIcon } from "lucide-react"

export type PageId = "stop" | "walk" | "avoid" | "leave" | "quiet" | "text"

export type State = {
  stop: string
  /** Metres a minute. */
  pace: number
  stairs: boolean
  crowds: boolean
  changes: boolean
  /** Minutes of warning before you have to go. */
  warn: number
  voice: boolean
  quiet: boolean
  quietFrom: string
  /** Steps from the normal size. */
  text: number
  bold: boolean
}

export const first: State = {
  stop: "mill",
  pace: 80,
  stairs: false,
  crowds: true,
  changes: false,
  warn: 3,
  voice: false,
  quiet: true,
  quietFrom: "22:00",
  text: 0,
  bold: false,
}

export const stops: { id: string; name: string; metres: number; stairs: boolean; line: string; to: string; leaves: number }[] = [
  { id: "mill", name: "Mill Lane", metres: 320, stairs: true, line: "6", to: "Old Harbour", leaves: 14 },
  { id: "school", name: "Music School", metres: 450, stairs: false, line: "6", to: "Old Harbour", leaves: 17 },
  { id: "bridge", name: "Heron Bridge", metres: 610, stairs: false, line: "11", to: "Central Station", leaves: 19 },
  { id: "market", name: "Flower Market", metres: 740, stairs: false, line: "2", to: "Botanic Garden", leaves: 22 },
]
export const stopOf = (id: string) => stops.find((stop) => stop.id === id) ?? stops[0]

export const paces = [
  { value: 60, name: "Slowly" },
  { value: 80, name: "Normal" },
  { value: 105, name: "Fast" },
]
export const nights = ["21:00", "22:00", "23:00"]
export const sizes = ["Small", "Normal", "Large", "Larger", "Largest"]

export const minutes = (state: State) => Math.max(1, Math.round(stopOf(state.stop).metres / state.pace))

export const groups: { name: string; pages: { id: PageId; name: string; icon: LucideIcon; now: (state: State) => string }[] }[] = [
  {
    name: "On the way",
    pages: [
      { id: "stop", name: "Home stop", icon: MapPinIcon, now: (state) => stopOf(state.stop).name },
      { id: "walk", name: "How you walk", icon: FootprintsIcon, now: (state) => paces.find((pace) => pace.value === state.pace)?.name ?? "" },
      {
        id: "avoid",
        name: "What to avoid",
        icon: AccessibilityIcon,
        now: (state) => `${[state.stairs, state.crowds, state.changes].filter(Boolean).length || "Nothing"}`,
      },
    ],
  },
  {
    name: "Telling you",
    pages: [
      { id: "leave", name: "Time to leave", icon: BellRingIcon, now: (state) => (state.warn ? `${state.warn} min before` : "Off") },
      { id: "quiet", name: "Quiet at night", icon: MoonIcon, now: (state) => (state.quiet ? `From ${state.quietFrom}` : "Off") },
    ],
  },
  { name: "Reading", pages: [{ id: "text", name: "Text size", icon: TypeIcon, now: (state) => sizes[state.text + 1] }] },
]

export const pageOf = (id: PageId) => groups.flatMap((group) => group.pages).find((page) => page.id === id) ?? groups[0].pages[0]
